import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import * as XLSX from 'xlsx';
import {
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Download,
  ExternalLink,
  FileSpreadsheet,
  Heart,
  Image as ImageIcon,
  Link2,
  LogOut,
  MapPin,
  Palette,
  Plus,
  RefreshCw,
  Search,
  Sparkles,
  Trash2,
  Upload,
  Users,
  X,
} from 'lucide-react';
import { useDocumentMetadata } from '../hooks/useDocumentMetadata';
import {
  autoSlugFromCoupleNames,
  DIETARY_OPTIONS,
  sanitizeWeddingSlug,
  validateWeddingSlug,
  WEDDING_THEMES,
  WeddingCoverMode,
  WeddingDesignTheme,
  WeddingGuestRecord,
  WeddingScheduleItem,
  WeddingWithStats,
} from '../lib/weddingTypes';
import {
  getPatternCssStyle,
  getStationerySpec,
  StationeryCrestOrnament,
} from '../components/weddings/WeddingStationery';
import {
  formatKbSize,
  optimizeWeddingCoverImage,
  OptimizedCoverImageResult,
} from '../lib/weddingImageOptimizer';

interface ParsedGuestDraft {
  full_name: string;
  table_number: string;
  seat_count: number;
  guest_group: string;
}

function normalizeHeaderKey(raw: string): string {
  return (raw || '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
}

function extractField(row: Record<string, any>, aliases: string[]): string {
  const keys = Object.keys(row);
  for (const k of keys) {
    const nk = normalizeHeaderKey(k);
    if (aliases.includes(nk)) {
      const val = row[k];
      return val === undefined || val === null ? '' : String(val).trim();
    }
  }
  return '';
}

async function parseGuestSpreadsheet(file: File): Promise<ParsedGuestDraft[]> {
  const buffer = await file.arrayBuffer();
  const workbook = XLSX.read(buffer, { type: 'array' });
  const firstSheetName = workbook.SheetNames[0];
  if (!firstSheetName) {
    throw new Error('The uploaded spreadsheet contains no worksheets.');
  }

  const sheet = workbook.Sheets[firstSheetName];
  const rawRows = XLSX.utils.sheet_to_json<Record<string, any>>(sheet, { defval: '' });

  if (!rawRows || rawRows.length === 0) {
    throw new Error('The uploaded spreadsheet is empty.');
  }

  const parsed: ParsedGuestDraft[] = [];
  for (const row of rawRows) {
    const fullName = extractField(row, [
      'fullname',
      'name',
      'guestname',
      'guest',
      'attendee',
      'invitee',
    ]);
    if (!fullName) continue;

    const tableNumber =
      extractField(row, [
        'tablenumber',
        'table',
        'tableno',
        'tableid',
        'seatingtable',
      ]) || 'TBA';

    const rawSeats = extractField(row, [
      'seatcount',
      'seats',
      'reservedseats',
      'guests',
      'partysize',
      'count',
      'pax',
    ]);
    const numericSeats = parseInt(rawSeats, 10);
    const seatCount = Number.isFinite(numericSeats) && numericSeats >= 1 ? Math.min(30, numericSeats) : 1;

    const guestGroup = extractField(row, [
      'groupside',
      'group',
      'side',
      'family',
      'category',
      'guestgroup',
    ]);

    parsed.push({
      full_name: fullName,
      table_number: tableNumber,
      seat_count: seatCount,
      guest_group: guestGroup,
    });
  }

  if (parsed.length === 0) {
    throw new Error(
      'No valid guest rows found. Include columns: Full Name, Table Number, Seat Count, Group / Side.'
    );
  }

  return parsed;
}

export default function WeddingAdmin() {
  const navigate = useNavigate();

  useDocumentMetadata({
    title: 'Weddings Admin Studio',
    description: 'Private management studio for digital wedding invitations, table seating, and live RSVPs.',
    noindex: true,
  });

  useEffect(() => {
    (window as any).__PW_DISABLE_ADSENSE__ = true;
  }, []);

  const [checkingAuth, setCheckingAuth] = useState(true);
  const [adminUsername, setAdminUsername] = useState('Studio Admin');
  const [weddings, setWeddings] = useState<WeddingWithStats[]>([]);
  const [loadingList, setLoadingList] = useState(false);
  const [activeView, setActiveView] = useState<'overview' | 'create'>('overview');

  // Create New Wedding State
  const [coupleNames, setCoupleNames] = useState('');
  const [slugInput, setSlugInput] = useState('');
  const [slugTouched, setSlugTouched] = useState(false);
  const [eventDate, setEventDate] = useState('');
  const [eventTime, setEventTime] = useState('');
  const [venueName, setVenueName] = useState('');
  const [venueAddress, setVenueAddress] = useState('');
  const [venueMapUrl, setVenueMapUrl] = useState('');
  const [dressCode, setDressCode] = useState('');
  const [welcomeMessage, setWelcomeMessage] = useState(
    'Together with our families, we joyfully invite you to celebrate our wedding day.'
  );
  const [designTheme, setDesignTheme] = useState<WeddingDesignTheme>('kandyan');
  const [coverMode, setCoverMode] = useState<WeddingCoverMode>('pattern');
  const [dietaryEnabled, setDietaryEnabled] = useState<boolean>(true);
  const [optimizedCover, setOptimizedCover] = useState<OptimizedCoverImageResult | null>(null);
  const [optimizingCover, setOptimizingCover] = useState(false);
  const [coverError, setCoverError] = useState('');
  const [schedule, setSchedule] = useState<WeddingScheduleItem[]>([
    { time: '4:00 PM', title: 'Ceremony Arrival & Seating', description: 'Soft string prelude in the garden courtyard.' },
    { time: '4:30 PM', title: 'Wedding Vows & Exchange of Rings', description: 'Ceremony followed by family portraits.' },
    { time: '6:30 PM', title: 'Dinner Reception & Toasts', description: 'Candlelit dinner, first dance, and evening celebration.' },
  ]);

  // Excel Upload & Preview State
  const [parsedGuests, setParsedGuests] = useState<ParsedGuestDraft[]>([]);
  const [uploadedFileName, setUploadedFileName] = useState('');
  const [uploadError, setUploadError] = useState('');
  const [isDragging, setIsDragging] = useState(false);

  // Submission & Feedback State
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [createdBanner, setCreatedBanner] = useState<WeddingWithStats | null>(null);
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  // Edit Existing Wedding Theme / Opening Cover Modal State
  const [appearanceModal, setAppearanceModal] = useState<{
    wedding: WeddingWithStats;
    designTheme: WeddingDesignTheme;
    coverMode: WeddingCoverMode;
    existingCoverUrl: string;
    optimizedCover: OptimizedCoverImageResult | null;
    optimizing: boolean;
    saving: boolean;
    error: string;
  } | null>(null);

  // Live Guest Inspector Modal State
  const [inspectModal, setInspectModal] = useState<{
    wedding: WeddingWithStats;
    guests: WeddingGuestRecord[];
    loading: boolean;
    filter: string;
  } | null>(null);

  const loadWeddings = useCallback(async () => {
    setLoadingList(true);
    try {
      const res = await fetch('/api/weddings/admin', { credentials: 'include' });
      if (res.status === 401) {
        navigate('/admin', { replace: true });
        return;
      }
      if (res.ok) {
        const data = await res.json();
        setWeddings(Array.isArray(data.weddings) ? data.weddings : []);
      }
    } catch (err) {
      console.error('Failed to fetch weddings:', err);
    } finally {
      setLoadingList(false);
    }
  }, [navigate]);

  useEffect(() => {
    let active = true;
    fetch('/api/weddings/admin?action=me', { credentials: 'include' })
      .then(async (res) => {
        if (!active) return;
        if (!res.ok) {
          navigate('/admin', { replace: true });
          return;
        }
        const data = await res.json();
        setAdminUsername(data.username || 'Studio Admin');
        setCheckingAuth(false);
        await loadWeddings();
      })
      .catch(() => {
        if (active) navigate('/admin', { replace: true });
      });
    return () => {
      active = false;
    };
  }, [loadWeddings, navigate]);

  const handleSignOut = async () => {
    try {
      await fetch('/api/weddings/admin?action=logout', {
        method: 'POST',
        credentials: 'include',
      });
    } catch {
      // Proceed to login page cleanly even on transient error
    }
    navigate('/admin', { replace: true });
  };

  const handleCoupleNamesChange = (val: string) => {
    setCoupleNames(val);
    if (!slugTouched) {
      setSlugInput(autoSlugFromCoupleNames(val));
    }
  };

  const slugValidation = useMemo(() => {
    if (!slugInput) {
      return { valid: false, slug: '', error: 'Auto-generated from Couple Names or enter manually.' };
    }
    return validateWeddingSlug(slugInput);
  }, [slugInput]);

  const handleFileSelection = async (file: File | null | undefined) => {
    if (!file) return;
    setUploadError('');
    try {
      const guests = await parseGuestSpreadsheet(file);
      setParsedGuests(guests);
      setUploadedFileName(file.name);
    } catch (err: any) {
      setParsedGuests([]);
      setUploadedFileName('');
      setUploadError(err?.message || 'Could not parse Excel spreadsheet.');
    }
  };

  const totalParsedSeats = useMemo(
    () => parsedGuests.reduce((sum, g) => sum + (Number(g.seat_count) || 1), 0),
    [parsedGuests]
  );

  const summaryStats = useMemo(() => {
    return weddings.reduce(
      (acc, w) => {
        acc.weddings += 1;
        acc.guests += w.stats.totalGuests;
        acc.attendingHeads += w.stats.attendingHeads;
        acc.pending += w.stats.pendingParties;
        return acc;
      },
      { weddings: 0, guests: 0, attendingHeads: 0, pending: 0 }
    );
  }, [weddings]);

  const handleCopyLink = (slug: string) => {
    const url = `${window.location.origin}/${slug}`;
    navigator.clipboard.writeText(url).catch(() => {});
    setCopiedSlug(slug);
    setTimeout(() => setCopiedSlug(null), 2200);
  };

  const handleExportRsvpExcel = async (wedding: WeddingWithStats) => {
    try {
      const res = await fetch(
        `/api/weddings/admin?weddingId=${encodeURIComponent(wedding.id)}`,
        { credentials: 'include' }
      );
      if (!res.ok) {
        alert('Failed to fetch live guest RSVP rows for export.');
        return;
      }
      const data = await res.json();
      const guests: WeddingGuestRecord[] = data.guests || [];
      const includeDietary = wedding.dietary_enabled !== false;

      // Compute RSVP analytics
      let totalSeats = 0;
      let attendingParties = 0;
      let attendingGuests = 0;
      let declinedParties = 0;
      let pendingParties = 0;
      let pendingSeats = 0;
      const dietaryCounts: Record<string, number> = {};
      for (const opt of DIETARY_OPTIONS) {
        dietaryCounts[opt.value] = 0;
      }

      for (const g of guests) {
        const seats = Number(g.seat_count) || 1;
        totalSeats += seats;
        if (g.rsvp_status === 'attending') {
          const coming = Number(g.attending_count) || seats;
          attendingParties += 1;
          attendingGuests += coming;
          if (includeDietary) {
            const rawDiet = (g.dietary_notes || 'None').trim() || 'None';
            dietaryCounts[rawDiet] = (dietaryCounts[rawDiet] || 0) + coming;
          }
        } else if (g.rsvp_status === 'declined') {
          declinedParties += 1;
        } else {
          pendingParties += 1;
          pendingSeats += seats;
        }
      }

      const respondedParties = attendingParties + declinedParties;
      const responseRate = guests.length > 0 ? Math.round((respondedParties / guests.length) * 100) : 0;
      const attendanceRate = totalSeats > 0 ? Math.round((attendingGuests / totalSeats) * 100) : 0;

      // Sheet 1: Summary & Analytics
      const summaryRows: Array<Array<string | number>> = [
        ['PreciousWeddings — RSVP Summary & Analytics', ''],
        ['Couple', wedding.couple_names],
        ['Event Date', wedding.event_date || ''],
        ['Venue', wedding.venue_name || ''],
        ['Dietary Feature', includeDietary ? 'Enabled' : 'Disabled'],
        ['Exported At', new Date().toLocaleString()],
        ['', ''],
        ['RSVP Metric', 'Count'],
        ['Total Invited Parties', guests.length],
        ['Total Invited Seats', totalSeats],
        ['Total Coming (Parties)', attendingParties],
        ['Total Coming (Guests)', attendingGuests],
        ['Total Declined (Parties)', declinedParties],
        ['No Response / Pending (Parties)', pendingParties],
        ['No Response / Pending (Seats)', pendingSeats],
        ['Response Rate (%)', `${responseRate}%`],
        ['Attendance Rate of Invited Seats (%)', `${attendanceRate}%`],
      ];

      if (includeDietary) {
        summaryRows.push(['', '']);
        summaryRows.push(['Dietary Breakdown (Attending Guests)', 'Guests']);
        for (const [label, count] of Object.entries(dietaryCounts)) {
          summaryRows.push([label, count]);
        }
      }

      const summaryWs = XLSX.utils.aoa_to_sheet(summaryRows);
      summaryWs['!merges'] = [{ s: { r: 0, c: 0 }, e: { r: 0, c: 1 } }];
      summaryWs['!cols'] = [{ wch: 42 }, { wch: 28 }];
      summaryWs['!rows'] = summaryRows.map((row, idx) => {
        if (idx === 0) return { hpt: 28 };
        if (row[0] === 'RSVP Metric' || row[0] === 'Dietary Breakdown (Attending Guests)') {
          return { hpt: 24 };
        }
        if (row[0] === '' && row[1] === '') return { hpt: 12 };
        return { hpt: 20 };
      });

      // Sheet 2: Detailed RSVP Guest List
      const exportRows = guests.map((g) => {
        const base: Record<string, string | number> = {
          'Full Name': g.full_name,
          'Table Number': g.table_number,
          'Seat Count': g.seat_count,
          'Group / Side': g.guest_group || '',
          'RSVP Status': g.rsvp_status === 'pending' ? 'NO RESPONSE' : g.rsvp_status.toUpperCase(),
          'Attending Count': g.attending_count,
        };
        if (includeDietary) {
          base['Dietary Preference'] = g.dietary_notes || 'None';
        }
        base['Guest Message'] = g.guest_message || '';
        base['RSVP Updated At'] = g.rsvp_updated_at
          ? new Date(g.rsvp_updated_at).toLocaleString()
          : 'Not Yet Replied';
        return base;
      });

      const guestsWs = XLSX.utils.json_to_sheet(exportRows);
      const guestColWidths = [
        { wch: 28 }, // Full Name
        { wch: 15 }, // Table Number
        { wch: 13 }, // Seat Count
        { wch: 20 }, // Group / Side
        { wch: 16 }, // RSVP Status
        { wch: 16 }, // Attending Count
      ];
      if (includeDietary) {
        guestColWidths.push({ wch: 22 }); // Dietary Preference
      }
      guestColWidths.push(
        { wch: 40 }, // Guest Message
        { wch: 24 }  // RSVP Updated At
      );
      guestsWs['!cols'] = guestColWidths;
      guestsWs['!rows'] = [
        { hpt: 24 },
        ...exportRows.map(() => ({ hpt: 20 })),
      ];
      if (exportRows.length > 0) {
        const lastColLetter = XLSX.utils.encode_col(guestColWidths.length - 1);
        guestsWs['!autofilter'] = { ref: `A1:${lastColLetter}${exportRows.length + 1}` };
      }

      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, summaryWs, 'Summary & Analytics');
      XLSX.utils.book_append_sheet(wb, guestsWs, 'RSVP Guest List');
      XLSX.writeFile(wb, `${wedding.slug}-rsvp-list.xlsx`);
    } catch (err) {
      console.error('Export error:', err);
      alert('Error generating RSVP Excel export.');
    }
  };

  const handleOpenInspector = async (wedding: WeddingWithStats) => {
    setInspectModal({ wedding, guests: [], loading: true, filter: '' });
    try {
      const res = await fetch(
        `/api/weddings/admin?weddingId=${encodeURIComponent(wedding.id)}`,
        { credentials: 'include' }
      );
      if (res.ok) {
        const data = await res.json();
        setInspectModal({ wedding, guests: data.guests || [], loading: false, filter: '' });
      } else {
        setInspectModal({ wedding, guests: [], loading: false, filter: '' });
      }
    } catch {
      setInspectModal({ wedding, guests: [], loading: false, filter: '' });
    }
  };

  const handleToggleActive = async (wedding: WeddingWithStats) => {
    try {
      const res = await fetch('/api/weddings/admin', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ id: wedding.id, is_active: !wedding.is_active }),
      });
      if (res.ok) {
        setWeddings((prev) =>
          prev.map((w) => (w.id === wedding.id ? { ...w, is_active: !wedding.is_active } : w))
        );
      }
    } catch (err) {
      console.error('Failed to update status:', err);
    }
  };

  const handleToggleDietary = async (wedding: WeddingWithStats) => {
    const nextEnabled = wedding.dietary_enabled === false;
    try {
      const res = await fetch('/api/weddings/admin', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ id: wedding.id, dietary_enabled: nextEnabled }),
      });
      if (res.ok) {
        setWeddings((prev) =>
          prev.map((w) => (w.id === wedding.id ? { ...w, dietary_enabled: nextEnabled } : w))
        );
      }
    } catch (err) {
      console.error('Failed to update dietary setting:', err);
    }
  };

  const handleDeleteWedding = async (wedding: WeddingWithStats) => {
    if (
      !window.confirm(
        `Permanently delete the wedding portal "${wedding.couple_names}" (/${wedding.slug}) and all ${wedding.stats.totalGuests} guest records?`
      )
    ) {
      return;
    }
    try {
      const res = await fetch(
        `/api/weddings/admin?weddingId=${encodeURIComponent(wedding.id)}`,
        { method: 'DELETE', credentials: 'include' }
      );
      if (res.ok) {
        setWeddings((prev) => prev.filter((w) => w.id !== wedding.id));
      }
    } catch (err) {
      console.error('Delete wedding failed:', err);
    }
  };

  const handleCreateCoverFile = async (file: File | null | undefined) => {
    if (!file) return;
    setCoverError('');
    setOptimizingCover(true);
    try {
      const result = await optimizeWeddingCoverImage(file);
      setOptimizedCover(result);
      setCoverMode('image');
    } catch (err: any) {
      setCoverError(err?.message || 'Failed to optimize cover image.');
    } finally {
      setOptimizingCover(false);
    }
  };

  const handleAppearanceCoverFile = async (file: File | null | undefined) => {
    if (!file || !appearanceModal) return;
    const targetWeddingId = appearanceModal.wedding.id;
    setAppearanceModal((prev) =>
      prev && prev.wedding.id === targetWeddingId
        ? { ...prev, optimizing: true, error: '' }
        : prev
    );
    try {
      const result = await optimizeWeddingCoverImage(file);
      setAppearanceModal((prev) =>
        prev && prev.wedding.id === targetWeddingId
          ? { ...prev, optimizedCover: result, coverMode: 'image', optimizing: false }
          : prev
      );
    } catch (err: any) {
      setAppearanceModal((prev) =>
        prev && prev.wedding.id === targetWeddingId
          ? { ...prev, optimizing: false, error: err?.message || 'Failed to optimize image.' }
          : prev
      );
    }
  };

  const handleSaveAppearanceModal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!appearanceModal) return;

    if (
      appearanceModal.coverMode === 'image' &&
      !appearanceModal.optimizedCover?.dataUrl &&
      !appearanceModal.existingCoverUrl
    ) {
      setAppearanceModal((prev) =>
        prev ? { ...prev, error: 'Please select a cover image or switch to Pattern (Default).' } : null
      );
      return;
    }

    setAppearanceModal((prev) => (prev ? { ...prev, saving: true, error: '' } : null));
    try {
      const bodyPayload: Record<string, any> = {
        id: appearanceModal.wedding.id,
        design_theme: appearanceModal.designTheme,
        cover_mode: appearanceModal.coverMode,
      };
      if (appearanceModal.coverMode === 'image') {
        if (appearanceModal.optimizedCover?.dataUrl) {
          bodyPayload.cover_image_data = appearanceModal.optimizedCover.dataUrl;
        } else {
          bodyPayload.cover_image_url = appearanceModal.existingCoverUrl;
        }
      }

      const res = await fetch('/api/weddings/admin', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(bodyPayload),
      });
      const data = await res.json();
      if (!res.ok) {
        setAppearanceModal((prev) =>
          prev ? { ...prev, saving: false, error: data.error || 'Failed to update appearance.' } : null
        );
        return;
      }

      const updated = data.wedding;
      setWeddings((prev) =>
        prev.map((w) =>
          w.id === updated.id
            ? {
                ...w,
                design_theme: updated.design_theme,
                cover_mode: updated.cover_mode,
                cover_image_url: updated.cover_image_url,
              }
            : w
        )
      );
      setAppearanceModal(null);
    } catch (err: any) {
      setAppearanceModal((prev) =>
        prev ? { ...prev, saving: false, error: err?.message || 'Network error updating appearance.' } : null
      );
    }
  };

  const handleCreateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');

    if (!coupleNames.trim()) {
      setSubmitError('Please enter the couple names.');
      return;
    }
    if (!slugValidation.valid) {
      setSubmitError(slugValidation.error || 'Please choose a valid couple URL slug.');
      return;
    }
    if (coverMode === 'image' && !optimizedCover?.dataUrl) {
      setSubmitError('Please upload a cover image or select Ornamental Pattern (Default).');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/weddings/admin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          couple_names: coupleNames.trim(),
          slug: slugValidation.slug,
          event_date: eventDate.trim(),
          event_time: eventTime.trim(),
          venue_name: venueName.trim(),
          venue_address: venueAddress.trim(),
          venue_map_url: venueMapUrl.trim(),
          dress_code: dressCode.trim(),
          welcome_message: welcomeMessage.trim(),
          schedule: schedule.filter((s) => s.time.trim() || s.title.trim()),
          design_theme: designTheme,
          cover_mode: coverMode,
          cover_image_data: coverMode === 'image' ? optimizedCover?.dataUrl : undefined,
          dietary_enabled: dietaryEnabled,
          guests: parsedGuests,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setSubmitError(data.error || 'Failed to create wedding invitation.');
        return;
      }

      const created: WeddingWithStats = data.wedding;
      setWeddings((prev) => [created, ...prev]);
      setCreatedBanner(created);

      // Reset create form cleanly
      setCoupleNames('');
      setSlugInput('');
      setSlugTouched(false);
      setEventDate('');
      setEventTime('');
      setVenueName('');
      setVenueAddress('');
      setVenueMapUrl('');
      setDressCode('');
      setCoverMode('pattern');
      setOptimizedCover(null);
      setCoverError('');
      setParsedGuests([]);
      setUploadedFileName('');
      setActiveView('overview');
    } catch (err: any) {
      setSubmitError(err?.message || 'Network error creating wedding.');
    } finally {
      setSubmitting(false);
    }
  };

  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-[#FAF8F4] flex items-center justify-center p-6">
        <div className="flex flex-col items-center gap-3 text-stone-600">
          <div className="w-10 h-10 rounded-full border-2 border-[#C5A467] border-t-transparent animate-spin" />
          <p className="text-xs font-serif tracking-wide text-stone-500">
            Verifying Weddings Studio Session...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-stone-900 font-sans">
      {/* Isolated Luxury Top Studio Bar (zero e-wish nav/footer/AdSense) */}
      <header className="sticky top-0 z-30 bg-[#FAF8F4]/95 backdrop-blur-md border-b border-stone-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-lg overflow-hidden bg-[#131214] border border-[#C5A467]/60 inline-flex items-center justify-center shrink-0 shadow-xs">
              <img
                src="/favicon.png"
                alt="PreciousWeddings logo"
                width={36}
                height={36}
                className="w-full h-full object-cover scale-[1.37]"
              />
            </span>
            <div>
              <div className="text-sm font-serif font-bold tracking-tight text-stone-900">
                Precious<span className="text-[#A87239]">Weddings</span> Atelier
              </div>
              <div className="text-[11px] text-stone-500">
                Private E-Invitation &amp; Guest Table Concierge
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              to="/weddings"
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-stone-50 border border-stone-200 text-xs font-medium text-stone-700 transition"
            >
              <span>Weddings Overview</span>
            </Link>
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-stone-200 text-[11px] text-stone-600">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
              <span className="font-mono">{adminUsername}</span>
            </div>

            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-stone-100 border border-stone-200 text-xs font-semibold text-stone-700 transition cursor-pointer"
            >
              <LogOut size={14} />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* Studio View Switcher + Metrics Strip */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900 tracking-tight">
              Weddings Studio
            </h1>
            <p className="text-xs sm:text-sm text-stone-500 mt-1">
              Create bespoke couple invitation websites from Excel guest sheets and monitor live table RSVPs.
            </p>
          </div>

          <div className="flex items-center gap-2 bg-white p-1.5 rounded-2xl border border-stone-200/90 shadow-2xs self-start">
            <button
              type="button"
              onClick={() => setActiveView('overview')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition cursor-pointer ${
                activeView === 'overview'
                  ? 'bg-stone-900 text-white shadow-xs'
                  : 'text-stone-600 hover:bg-stone-100'
              }`}
            >
              All Weddings ({weddings.length})
            </button>
            <button
              type="button"
              onClick={() => {
                setCreatedBanner(null);
                setActiveView('create');
              }}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition cursor-pointer ${
                activeView === 'create'
                  ? 'bg-[#0F261F] text-[#E3C587] shadow-xs'
                  : 'bg-[#FAF6EE] text-[#6B501D] hover:bg-[#F3EBDC] border border-[#C5A467]/40'
              }`}
            >
              <Plus size={14} />
              <span>New Wedding &amp; Excel Import</span>
            </button>
          </div>
        </div>

        {/* Newly Generated Live Couple Link Banner */}
        {createdBanner && (
          <div className="rounded-3xl bg-[#0F261F] text-[#F5EFE2] border border-[#D4AF6A]/60 p-6 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-[#E3C587]">
                <Sparkles size={13} />
                <span>Wedding Invitation System Published</span>
              </div>
              <h2 className="text-xl font-serif font-bold">
                {createdBanner.couple_names} — {createdBanner.stats.totalGuests} Guests ({createdBanner.stats.totalReservedSeats} Reserved Seats)
              </h2>
              <p className="text-xs text-[#D5DFDA] font-mono">
                {typeof window !== 'undefined' ? window.location.origin : 'https://preciouswishes.com'}/{createdBanner.slug}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => handleCopyLink(createdBanner.slug)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-semibold text-white transition cursor-pointer"
              >
                {copiedSlug === createdBanner.slug ? <Check size={14} /> : <Copy size={14} />}
                <span>{copiedSlug === createdBanner.slug ? 'Link Copied' : 'Copy Couple Link'}</span>
              </button>
              <a
                href={`/${createdBanner.slug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#E3C587] hover:bg-[#EDD39C] text-[#0F261F] text-xs font-bold transition"
              >
                <span>Open Invitation</span>
                <ExternalLink size={14} />
              </a>
            </div>
          </div>
        )}

        {/* Overview KPI Strip */}
        {activeView === 'overview' && (
          <>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white rounded-2xl border border-stone-200/90 p-5 shadow-2xs">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-400">
                  Wedding Portals
                </div>
                <div className="text-2xl font-serif font-bold text-stone-900 mt-1">
                  {summaryStats.weddings}
                </div>
              </div>
              <div className="bg-white rounded-2xl border border-stone-200/90 p-5 shadow-2xs">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-400">
                  Invited Parties
                </div>
                <div className="text-2xl font-serif font-bold text-stone-900 mt-1">
                  {summaryStats.guests}
                </div>
              </div>
              <div className="bg-white rounded-2xl border border-stone-200/90 p-5 shadow-2xs">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
                  Confirmed Heads
                </div>
                <div className="text-2xl font-serif font-bold text-emerald-800 mt-1">
                  {summaryStats.attendingHeads}
                </div>
              </div>
              <div className="bg-white rounded-2xl border border-stone-200/90 p-5 shadow-2xs">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-amber-700">
                  Pending Responses
                </div>
                <div className="text-2xl font-serif font-bold text-amber-800 mt-1">
                  {summaryStats.pending}
                </div>
              </div>
            </div>

            {/* All Weddings Table / List */}
            <div className="bg-white rounded-3xl border border-stone-200/90 shadow-xs overflow-hidden">
              <div className="px-6 py-4 border-b border-stone-100 flex items-center justify-between gap-4">
                <div>
                  <h2 className="text-base font-serif font-bold text-stone-900">
                    All Couple Invitations &amp; Live RSVPs
                  </h2>
                  <p className="text-xs text-stone-500">
                    Share private couple links or export updated seating and dietary spreadsheets at any time.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={loadWeddings}
                  disabled={loadingList}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-stone-50 hover:bg-stone-100 border border-stone-200 text-xs font-medium text-stone-700 transition cursor-pointer disabled:opacity-50"
                >
                  <RefreshCw size={13} className={loadingList ? 'animate-spin' : ''} />
                  <span>Refresh</span>
                </button>
              </div>

              {weddings.length === 0 ? (
                <div className="p-12 text-center space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#FAF6EE] border border-[#C5A467]/40 mx-auto flex items-center justify-center text-[#8B6B2E]">
                    <Heart size={20} />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-base font-serif font-bold text-stone-900">
                      No wedding invitations created yet
                    </h3>
                    <p className="text-xs text-stone-500 max-w-md mx-auto">
                      Upload a couple&apos;s Excel seating sheet, pick one of the four luxury stationery themes, and publish a dedicated URL in seconds.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveView('create')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0F261F] hover:bg-[#17382E] text-[#E3C587] text-xs font-bold transition cursor-pointer"
                  >
                    <Plus size={15} />
                    <span>Create First Wedding System</span>
                  </button>
                </div>
              ) : (
                <div className="divide-y divide-stone-100">
                  {weddings.map((w) => {
                    const themeLabel = getStationerySpec(w.design_theme).label;
                    return (
                      <div
                        key={w.id}
                        className="p-6 flex flex-col xl:flex-row xl:items-center justify-between gap-5 hover:bg-[#FAF8F4]/60 transition"
                      >
                        <div className="space-y-2 min-w-0">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <h3 className="text-lg font-serif font-bold text-stone-900">
                              {w.couple_names}
                            </h3>
                            <span
                              className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium border ${
                                w.is_active
                                  ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                                  : 'bg-stone-100 border-stone-200 text-stone-600'
                              }`}
                            >
                              {w.is_active ? 'Live' : 'Paused'}
                            </span>
                            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#FAF6EE] border border-[#C5A467]/40 text-[#7A5D27]">
                              {themeLabel}
                            </span>
                            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-stone-100 border border-stone-200 text-stone-600">
                              {w.cover_mode === 'image' && w.cover_image_url
                                ? 'Custom Photo Cover'
                                : 'Pattern Cover (Default)'}
                            </span>
                          </div>

                          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-stone-500">
                            <span className="inline-flex items-center gap-1.5 font-mono text-stone-700 bg-stone-100 px-2 py-0.5 rounded-md">
                              <Link2 size={12} className="text-stone-500" />
                              /{w.slug}
                            </span>
                            {w.event_date && (
                              <span className="inline-flex items-center gap-1">
                                <Calendar size={12} />
                                {w.event_date}
                                {w.event_time ? ` • ${w.event_time}` : ''}
                              </span>
                            )}
                            {w.venue_name && (
                              <span className="inline-flex items-center gap-1">
                                <MapPin size={12} />
                                {w.venue_name}
                              </span>
                            )}
                          </div>

                          {/* Live RSVP Counters */}
                          <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px]">
                            <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 font-semibold border border-emerald-200/70">
                              Attending: {w.stats.attendingParties} parties ({w.stats.attendingHeads} seats)
                            </span>
                            <span className="px-2.5 py-1 rounded-lg bg-rose-50 text-rose-800 font-semibold border border-rose-200/70">
                              Declined: {w.stats.declinedParties}
                            </span>
                            <span className="px-2.5 py-1 rounded-lg bg-amber-50 text-amber-800 font-semibold border border-amber-200/70">
                              Pending: {w.stats.pendingParties}
                            </span>
                            <span className="text-stone-400 font-medium">
                              Total Invited: {w.stats.totalGuests} parties ({w.stats.totalReservedSeats} seats)
                            </span>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleCopyLink(w.slug)}
                            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white hover:bg-stone-50 border border-stone-200 text-xs font-semibold text-stone-700 transition cursor-pointer"
                          >
                            {copiedSlug === w.slug ? <Check size={13} className="text-emerald-600" /> : <Copy size={13} />}
                            <span>{copiedSlug === w.slug ? 'Copied' : 'Copy Link'}</span>
                          </button>

                          <a
                            href={`/${w.slug}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white hover:bg-stone-50 border border-stone-200 text-xs font-semibold text-stone-700 transition"
                          >
                            <ExternalLink size={13} />
                            <span>Open</span>
                          </a>

                          <button
                            type="button"
                            onClick={() => handleOpenInspector(w)}
                            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white hover:bg-stone-50 border border-stone-200 text-xs font-semibold text-stone-700 transition cursor-pointer"
                          >
                            <Users size={13} />
                            <span>Guests</span>
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              setAppearanceModal({
                                wedding: w,
                                designTheme: w.design_theme,
                                coverMode:
                                  w.cover_mode === 'image' && w.cover_image_url
                                    ? 'image'
                                    : 'pattern',
                                existingCoverUrl: w.cover_image_url || '',
                                optimizedCover: null,
                                optimizing: false,
                                saving: false,
                                error: '',
                              })
                            }
                            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white hover:bg-stone-50 border border-stone-200 text-xs font-semibold text-stone-700 transition cursor-pointer"
                          >
                            <Palette size={13} />
                            <span>Theme &amp; Cover</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleExportRsvpExcel(w)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0F261F] hover:bg-[#17382E] text-[#E3C587] text-xs font-semibold transition cursor-pointer shadow-2xs"
                          >
                            <Download size={13} />
                            <span>Export RSVP Excel (.xlsx)</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleToggleDietary(w)}
                            className={`px-3 py-2 rounded-xl text-[11px] font-semibold transition cursor-pointer border ${
                              w.dietary_enabled !== false
                                ? 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                                : 'bg-stone-100 text-stone-500 border-stone-200 hover:bg-stone-200'
                            }`}
                            title="Toggle dietary preference dropdown on guest RSVP form"
                          >
                            {w.dietary_enabled !== false ? 'Dietary: On' : 'Dietary: Off'}
                          </button>

                          <button
                            type="button"
                            onClick={() => handleToggleActive(w)}
                            className="px-3 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-[11px] font-semibold text-stone-700 transition cursor-pointer"
                            title={w.is_active ? 'Pause invitation link' : 'Activate invitation link'}
                          >
                            {w.is_active ? 'Pause' : 'Activate'}
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDeleteWedding(w)}
                            className="p-2 rounded-xl text-stone-400 hover:text-rose-600 hover:bg-rose-50 transition cursor-pointer"
                            title="Delete Wedding"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </>
        )}

        {/* Create New Wedding & Excel Auto-Generator */}
        {activeView === 'create' && (
          <form onSubmit={handleCreateSubmit} className="space-y-8">
            {submitError && (
              <div className="rounded-2xl bg-rose-50 border border-rose-200 p-4 text-xs text-rose-800 font-medium">
                {submitError}
              </div>
            )}

            {/* 1. Event Details & Schedule Builder */}
            <section className="bg-white rounded-3xl border border-stone-200/90 p-6 sm:p-8 shadow-xs space-y-6">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-widest text-[#8B6B2E]">
                  Step 1 of 3
                </div>
                <h2 className="text-xl font-serif font-bold text-stone-900 mt-0.5">
                  Couple Details, Venue &amp; Day Schedule
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                    Couple Names *
                  </label>
                  <input
                    type="text"
                    required
                    value={coupleNames}
                    onChange={(e) => handleCoupleNamesChange(e.target.value)}
                    placeholder="e.g. John & Anna"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#C5A467]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                    Invitation Link Slug *
                  </label>
                  <div className="flex items-center rounded-xl border border-stone-300 overflow-hidden bg-stone-50 focus-within:ring-2 focus-within:ring-[#C5A467]">
                    <span className="px-3 text-xs text-stone-500 font-mono border-r border-stone-200 select-none">
                      preciouswishes.com/
                    </span>
                    <input
                      type="text"
                      required
                      value={slugInput}
                      onChange={(e) => {
                        setSlugTouched(true);
                        setSlugInput(sanitizeWeddingSlug(e.target.value));
                      }}
                      placeholder="johnandanna"
                      className="flex-1 px-3 py-2.5 text-sm font-mono bg-white focus:outline-none"
                    />
                  </div>
                  <p
                    className={`text-[11px] mt-1 ${
                      slugInput
                        ? slugValidation.valid
                          ? 'text-emerald-700'
                          : 'text-rose-600'
                        : 'text-stone-400'
                    }`}
                  >
                    {slugInput
                      ? slugValidation.valid
                        ? `Available format: /${slugValidation.slug}`
                        : slugValidation.error
                      : 'Auto-generated as lowercase slug (e.g. johnandanna)'}
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                    Wedding Date
                  </label>
                  <input
                    type="text"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    placeholder="e.g. Saturday, October 24, 2026"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#C5A467]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                    Ceremony Time
                  </label>
                  <input
                    type="text"
                    value={eventTime}
                    onChange={(e) => setEventTime(e.target.value)}
                    placeholder="e.g. 4:30 PM"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#C5A467]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                    Venue Name
                  </label>
                  <input
                    type="text"
                    value={venueName}
                    onChange={(e) => setVenueName(e.target.value)}
                    placeholder="e.g. Rosewood Glass Conservatory"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#C5A467]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                    Dress Code
                  </label>
                  <input
                    type="text"
                    value={dressCode}
                    onChange={(e) => setDressCode(e.target.value)}
                    placeholder="e.g. Black Tie Optional • Earthy Neutrals"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#C5A467]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                    Venue Address
                  </label>
                  <input
                    type="text"
                    value={venueAddress}
                    onChange={(e) => setVenueAddress(e.target.value)}
                    placeholder="Street address, city, postal code"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#C5A467]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                    Google Maps URL
                  </label>
                  <input
                    type="url"
                    value={venueMapUrl}
                    onChange={(e) => setVenueMapUrl(e.target.value)}
                    placeholder="https://maps.google.com/..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#C5A467]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                  Welcome Message
                </label>
                <textarea
                  rows={3}
                  value={welcomeMessage}
                  onChange={(e) => setWelcomeMessage(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#C5A467]"
                />
              </div>

              <label className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#FAF8F4] border border-stone-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={dietaryEnabled}
                  onChange={(e) => setDietaryEnabled(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-stone-300 text-[#0F261F] focus:ring-[#C5A467]"
                />
                <div className="space-y-0.5">
                  <span className="text-xs font-semibold text-stone-900 block">
                    Enable Dietary Preference Dropdown on RSVP
                  </span>
                  <span className="text-[11px] text-stone-500 block">
                    Lets guests pick None, Meat, Fish, Vegetarian, Vegan, Halal, or Other (included in Excel analytics).
                  </span>
                </div>
              </label>

              {/* Schedule Builder */}
              <div className="pt-2 border-t border-stone-100 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Clock size={15} className="text-[#8B6B2E]" />
                    <h3 className="text-sm font-serif font-bold text-stone-900">
                      Wedding Day Schedule Builder
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setSchedule((prev) => [...prev, { time: '', title: '', description: '' }])
                    }
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-xs font-semibold text-stone-700 transition cursor-pointer"
                  >
                    <Plus size={13} />
                    <span>Add Event</span>
                  </button>
                </div>

                <div className="space-y-2.5">
                  {schedule.map((item, idx) => (
                    <div
                      key={idx}
                      className="grid grid-cols-1 md:grid-cols-12 gap-2.5 p-3 rounded-2xl bg-[#FAF8F4] border border-stone-200/80 items-start"
                    >
                      <input
                        type="text"
                        value={item.time}
                        onChange={(e) =>
                          setSchedule((prev) =>
                            prev.map((row, rIdx) =>
                              rIdx === idx ? { ...row, time: e.target.value } : row
                            )
                          )
                        }
                        placeholder="Time (e.g. 5:00 PM)"
                        className="md:col-span-2 px-3 py-2 rounded-xl border border-stone-200 bg-white text-xs"
                      />
                      <input
                        type="text"
                        value={item.title}
                        onChange={(e) =>
                          setSchedule((prev) =>
                            prev.map((row, rIdx) =>
                              rIdx === idx ? { ...row, title: e.target.value } : row
                            )
                          )
                        }
                        placeholder="Title (e.g. Cocktail Hour)"
                        className="md:col-span-4 px-3 py-2 rounded-xl border border-stone-200 bg-white text-xs font-medium"
                      />
                      <input
                        type="text"
                        value={item.description}
                        onChange={(e) =>
                          setSchedule((prev) =>
                            prev.map((row, rIdx) =>
                              rIdx === idx ? { ...row, description: e.target.value } : row
                            )
                          )
                        }
                        placeholder="Brief note or location"
                        className="md:col-span-5 px-3 py-2 rounded-xl border border-stone-200 bg-white text-xs"
                      />
                      <button
                        type="button"
                        onClick={() => setSchedule((prev) => prev.filter((_, rIdx) => rIdx !== idx))}
                        className="md:col-span-1 p-2 rounded-xl text-stone-400 hover:text-rose-600 hover:bg-white transition cursor-pointer justify-self-end"
                        title="Remove schedule item"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 2. Card Design & Opening Cover Picker */}
            <section className="bg-white rounded-3xl border border-stone-200/90 p-6 sm:p-8 shadow-xs space-y-6">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-widest text-[#8B6B2E]">
                  Step 2 of 3
                </div>
                <h2 className="text-xl font-serif font-bold text-stone-900 mt-0.5">
                  Stationery Card Theme &amp; Opening Cover
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {WEDDING_THEMES.map((theme) => {
                  const selected = designTheme === theme.id;
                  const spec = getStationerySpec(theme.id);
                  return (
                    <button
                      key={theme.id}
                      type="button"
                      onClick={() => setDesignTheme(theme.id)}
                      className={`text-left rounded-2xl p-4 border-2 transition cursor-pointer flex flex-col justify-between gap-4 ${
                        selected
                          ? 'border-stone-900 bg-[#FAF8F4] shadow-sm'
                          : 'border-stone-200 hover:border-stone-300 bg-white'
                      }`}
                    >
                      <div
                        style={getPatternCssStyle(spec)}
                        className={`h-36 rounded-xl border ${spec.paperBorder} p-2.5 flex items-center justify-center relative overflow-hidden`}
                      >
                        <div
                          className={`w-full h-full ${spec.paperBg} border ${spec.paperInnerRule} px-3 py-2 flex flex-col items-center justify-center text-center gap-1`}
                        >
                          <StationeryCrestOrnament
                            kind={spec.ornament}
                            className={`${spec.accentText} scale-75`}
                          />
                          <div className={`text-sm font-serif font-bold ${spec.headingText}`}>
                            {coupleNames.trim() || 'Kasun & Dilhani'}
                          </div>
                          <div className={`text-[9px] uppercase tracking-[0.18em] ${spec.accentText}`}>
                            {theme.name}
                          </div>
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-serif font-bold text-stone-900">
                            {theme.name}
                          </span>
                          {selected && (
                            <CheckCircle2 size={16} className="text-stone-900 shrink-0" />
                          )}
                        </div>
                        <p className="text-[11px] text-stone-500 mt-0.5 leading-relaxed">
                          {theme.description}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Opening Pattern vs Custom Image Selector */}
              <div className="pt-5 border-t border-stone-100 space-y-4">
                <div>
                  <h3 className="text-sm font-serif font-bold text-stone-900">
                    Invitation Opening Experience
                  </h3>
                  <p className="text-xs text-stone-500 mt-0.5">
                    By default, couples open behind the theme&apos;s lightweight parting pattern. Optionally switch to an auto-optimized WebP cover photo.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setCoverMode('pattern')}
                    className={`text-left rounded-2xl p-4 border-2 transition cursor-pointer flex items-start gap-4 ${
                      coverMode === 'pattern'
                        ? 'border-stone-900 bg-[#FAF8F4]'
                        : 'border-stone-200 hover:border-stone-300 bg-white'
                    }`}
                  >
                    <div
                      style={getPatternCssStyle(getStationerySpec(designTheme))}
                      className="w-16 h-16 rounded-xl border border-stone-300 shrink-0"
                    />
                    <div className="space-y-1">
                      <div className="text-xs font-bold text-stone-900">
                        Ornamental Pattern Reveal (Default)
                      </div>
                      <p className="text-[11px] text-stone-500 leading-relaxed">
                        Parting cultural filigree doors matching the chosen theme. Zero image payload — instant load on all mobile networks.
                      </p>
                    </div>
                  </button>

                  <div
                    className={`rounded-2xl p-4 border-2 transition space-y-3 ${
                      coverMode === 'image'
                        ? 'border-stone-900 bg-[#FAF8F4]'
                        : 'border-stone-200 bg-white'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="text-xs font-bold text-stone-900 flex items-center gap-1.5">
                          <ImageIcon size={13} className="text-[#8B6B2E]" />
                          <span>Custom Cover Photo (Auto-Optimized WebP)</span>
                        </div>
                        <p className="text-[11px] text-stone-500 leading-relaxed">
                          Automatically compressed in-browser under 175 KB and edge-cached so your invitation opens smoothly.
                        </p>
                      </div>
                      {optimizedCover && (
                        <img
                          src={optimizedCover.dataUrl}
                          alt="Optimized couple cover preview"
                          className="w-14 h-14 rounded-lg object-cover border border-stone-300 shrink-0"
                        />
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-stone-50 border border-stone-300 text-xs font-semibold text-stone-800 cursor-pointer transition">
                        <Upload size={13} />
                        <span>
                          {optimizingCover
                            ? 'Optimizing Photo...'
                            : optimizedCover
                            ? 'Replace Photo'
                            : 'Upload Cover Photo'}
                        </span>
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp,image/avif"
                          className="sr-only"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            e.target.value = '';
                            handleCreateCoverFile(f);
                          }}
                        />
                      </label>

                      {optimizedCover && (
                        <span className="text-[11px] text-emerald-700 font-medium">
                          {formatKbSize(optimizedCover.originalBytes)} &rarr;{' '}
                          {formatKbSize(optimizedCover.optimizedBytes)}{' '}
                          {optimizedCover.mimeType === 'image/jpeg' ? 'JPEG' : 'WebP'} (
                          {optimizedCover.width}x{optimizedCover.height})
                        </span>
                      )}
                    </div>

                    {coverError && (
                      <div className="text-[11px] text-rose-600 font-medium">{coverError}</div>
                    )}
                  </div>
                </div>
              </div>
            </section>

            {/* 3. Excel Guest List Uploader */}
            <section className="bg-white rounded-3xl border border-stone-200/90 p-6 sm:p-8 shadow-xs space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-widest text-[#8B6B2E]">
                    Step 3 of 3
                  </div>
                  <h2 className="text-xl font-serif font-bold text-stone-900 mt-0.5">
                    Guest List &amp; Seating Excel Uploader
                  </h2>
                  <p className="text-xs text-stone-500 mt-0.5">
                    Accepted columns: <span className="font-mono text-stone-700">Full Name</span>,{' '}
                    <span className="font-mono text-stone-700">Table Number</span>,{' '}
                    <span className="font-mono text-stone-700">Seat Count</span>,{' '}
                    <span className="font-mono text-stone-700">Group / Side</span>
                  </p>
                </div>

                {parsedGuests.length > 0 && (
                  <div className="flex items-center gap-2 text-xs">
                    <span className="px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 font-semibold">
                      {parsedGuests.length} Guests • {totalParsedSeats} Total Seats
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setParsedGuests([]);
                        setUploadedFileName('');
                      }}
                      className="px-2.5 py-1.5 rounded-xl border border-stone-200 text-stone-500 hover:text-stone-800 transition cursor-pointer"
                    >
                      Clear
                    </button>
                  </div>
                )}
              </div>

              <label
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setIsDragging(false);
                  const dropped = e.dataTransfer.files?.[0];
                  handleFileSelection(dropped);
                }}
                className={`block rounded-2xl border-2 border-dashed p-8 text-center transition cursor-pointer ${
                  isDragging
                    ? 'border-[#C5A467] bg-[#FAF6EE]'
                    : 'border-stone-300 hover:border-[#C5A467] bg-[#FAF8F4]'
                }`}
              >
                <input
                  type="file"
                  accept=".xlsx,.xls,.csv"
                  className="sr-only"
                  onChange={(e) => handleFileSelection(e.target.files?.[0])}
                />
                <div className="w-11 h-11 rounded-2xl bg-white border border-stone-200 mx-auto flex items-center justify-center text-[#8B6B2E] shadow-2xs mb-3">
                  {uploadedFileName ? <FileSpreadsheet size={20} /> : <Upload size={20} />}
                </div>
                <div className="text-sm font-semibold text-stone-900">
                  {uploadedFileName
                    ? `Loaded "${uploadedFileName}" — Drop another file to replace`
                    : 'Drop Excel or CSV file here, or click to browse'}
                </div>
                <p className="text-xs text-stone-500 mt-1">
                  Supports .xlsx, .xls, and .csv parsed locally before importing to Supabase
                </p>
              </label>

              {uploadError && (
                <div className="rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs text-rose-700">
                  {uploadError}
                </div>
              )}

              {parsedGuests.length > 0 && (
                <div className="border border-stone-200 rounded-2xl overflow-hidden">
                  <div className="max-h-72 overflow-y-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead className="bg-stone-50 sticky top-0 border-b border-stone-200 text-stone-500 uppercase tracking-wider text-[10px]">
                        <tr>
                          <th className="py-2.5 px-4">#</th>
                          <th className="py-2.5 px-4">Full Name</th>
                          <th className="py-2.5 px-4">Table Number</th>
                          <th className="py-2.5 px-4">Seat Count</th>
                          <th className="py-2.5 px-4">Group / Side</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-100 bg-white">
                        {parsedGuests.map((g, idx) => (
                          <tr key={idx} className="hover:bg-stone-50/60">
                            <td className="py-2 px-4 text-stone-400 font-mono">{idx + 1}</td>
                            <td className="py-2 px-4 font-semibold text-stone-900">{g.full_name}</td>
                            <td className="py-2 px-4 font-mono text-stone-700">{g.table_number}</td>
                            <td className="py-2 px-4 font-mono text-stone-700">{g.seat_count}</td>
                            <td className="py-2 px-4 text-stone-600">{g.guest_group || '—'}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-stone-100">
                <p className="text-xs text-stone-500">
                  Publishes <span className="font-mono text-stone-700">/{slugValidation.slug || 'coupleslug'}</span> immediately with private RSVP table lookup.
                </p>
                <button
                  type="submit"
                  disabled={submitting || !coupleNames.trim() || !slugValidation.valid}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#0F261F] hover:bg-[#17382E] text-[#E3C587] text-sm font-bold shadow-md transition cursor-pointer disabled:opacity-50"
                >
                  <Sparkles size={16} />
                  <span>
                    {submitting
                      ? 'Publishing Wedding & Importing Guests...'
                      : 'Generate Entire Wedding System'}
                  </span>
                </button>
              </div>
            </section>
          </form>
        )}
      </main>

      {/* Live Guest RSVP Inspector Modal */}
      {inspectModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[85vh] flex flex-col border border-stone-200 shadow-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-stone-200 flex items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-serif font-bold text-stone-900">
                  {inspectModal.wedding.couple_names} — Guest List &amp; Seating
                </h3>
                <p className="text-xs text-stone-500">
                  {inspectModal.wedding.stats.attendingHeads} confirmed seats • {inspectModal.guests.length} parties
                </p>
              </div>
              <button
                type="button"
                onClick={() => setInspectModal(null)}
                className="p-2 rounded-xl text-stone-400 hover:text-stone-700 hover:bg-stone-100 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="px-6 py-3 border-b border-stone-100 bg-stone-50/70 flex items-center gap-3">
              <Search size={14} className="text-stone-400" />
              <input
                type="text"
                value={inspectModal.filter}
                onChange={(e) =>
                  setInspectModal((prev) => (prev ? { ...prev, filter: e.target.value } : null))
                }
                placeholder="Filter by guest name, table number, or RSVP status..."
                className="flex-1 bg-transparent text-xs focus:outline-none text-stone-800"
              />
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {inspectModal.loading ? (
                <div className="py-12 text-center text-xs text-stone-500">Loading guest list...</div>
              ) : inspectModal.guests.length === 0 ? (
                <div className="py-12 text-center text-xs text-stone-500">
                  No guests uploaded for this wedding yet.
                </div>
              ) : (
                <div className="rounded-xl border border-stone-200 overflow-hidden shadow-xs bg-white">
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[620px] text-left border-collapse text-xs">
                      <thead className="sticky top-0 z-10 bg-stone-50 border-b border-stone-200 text-[10px] font-semibold uppercase tracking-wider text-stone-500">
                        <tr>
                          <th className="py-3 pl-4 pr-3">Guest Name</th>
                          <th className="py-3 px-3">Table</th>
                          <th className="py-3 px-3">Seats</th>
                          <th className="py-3 px-3">RSVP</th>
                          <th className="py-3 pl-3 pr-4">Dietary / Wish</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-100">
                        {inspectModal.guests
                          .filter((g) => {
                            const q = inspectModal.filter.trim().toLowerCase();
                            if (!q) return true;
                            return (
                              g.full_name.toLowerCase().includes(q) ||
                              g.table_number.toLowerCase().includes(q) ||
                              g.rsvp_status.toLowerCase().includes(q) ||
                              (g.dietary_notes || '').toLowerCase().includes(q)
                            );
                          })
                          .map((g, idx) => (
                            <tr
                              key={g.id}
                              className={`transition-colors hover:bg-amber-50/50 ${
                                idx % 2 === 1 ? 'bg-stone-50/40' : 'bg-white'
                              }`}
                            >
                              <td className="py-3 pl-4 pr-3 font-semibold text-stone-900">
                                {g.full_name}
                                {g.guest_group ? (
                                  <span className="block text-[10px] font-normal text-stone-400 mt-0.5">
                                    {g.guest_group}
                                  </span>
                                ) : null}
                              </td>
                              <td className="py-3 px-3">
                                <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-stone-100 border border-stone-200 font-mono text-[11px] font-medium text-stone-700">
                                  {g.table_number}
                                </span>
                              </td>
                              <td className="py-3 px-3">
                                <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-stone-50 border border-stone-200/80 font-mono text-[11px] text-stone-700">
                                  {g.attending_count} / {g.seat_count}
                                </span>
                              </td>
                              <td className="py-3 px-3">
                                <span
                                  className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-semibold capitalize ${
                                    g.rsvp_status === 'attending'
                                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                      : g.rsvp_status === 'declined'
                                      ? 'bg-rose-50 text-rose-700 border border-rose-200'
                                      : 'bg-amber-50 text-amber-700 border border-amber-200'
                                  }`}
                                >
                                  <span
                                    className={`w-1.5 h-1.5 rounded-full ${
                                      g.rsvp_status === 'attending'
                                        ? 'bg-emerald-500'
                                        : g.rsvp_status === 'declined'
                                        ? 'bg-rose-500'
                                        : 'bg-amber-500'
                                    }`}
                                  />
                                  {g.rsvp_status === 'pending' ? 'No Response' : g.rsvp_status}
                                </span>
                              </td>
                              <td className="py-3 pl-3 pr-4 text-stone-600 max-w-xs space-y-1">
                                {g.dietary_notes && g.dietary_notes !== 'None' ? (
                                  <span className="inline-block px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-200/80 text-[10px] font-medium">
                                    {g.dietary_notes}
                                  </span>
                                ) : null}
                                {g.guest_message ? (
                                  <div className="italic text-stone-500 leading-relaxed">
                                    "{g.guest_message}"
                                  </div>
                                ) : !g.dietary_notes || g.dietary_notes === 'None' ? (
                                  <span className="text-stone-300">—</span>
                                ) : null}
                              </td>
                            </tr>
                          ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Edit Theme & Opening Cover Modal */}
      {appearanceModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveAppearanceModal}
            className="bg-white rounded-3xl max-w-xl w-full border border-stone-200 shadow-2xl overflow-hidden"
          >
            <div className="px-6 py-4 border-b border-stone-200 flex items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-serif font-bold text-stone-900">
                  {appearanceModal.wedding.couple_names} — Theme &amp; Opening Cover
                </h3>
                <p className="text-xs text-stone-500 font-mono">
                  /{appearanceModal.wedding.slug}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setAppearanceModal(null)}
                className="p-2 rounded-xl text-stone-400 hover:text-stone-700 hover:bg-stone-100 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-stone-700">
                  Card Stationery Theme
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  {WEDDING_THEMES.map((t) => {
                    const active = appearanceModal.designTheme === t.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() =>
                          setAppearanceModal((prev) =>
                            prev ? { ...prev, designTheme: t.id } : null
                          )
                        }
                        className={`p-3 rounded-xl border text-left transition cursor-pointer ${
                          active
                            ? 'border-stone-900 bg-[#FAF8F4]'
                            : 'border-stone-200 hover:border-stone-300 bg-white'
                        }`}
                      >
                        <div className="text-xs font-serif font-bold text-stone-900">{t.name}</div>
                        <div className="text-[10px] text-stone-500">{t.subtitle}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2.5">
                <label className="block text-xs font-semibold text-stone-700">
                  Opening Cover Mode
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      setAppearanceModal((prev) =>
                        prev ? { ...prev, coverMode: 'pattern', error: '' } : null
                      )
                    }
                    className={`p-3 rounded-xl border text-left transition cursor-pointer ${
                      appearanceModal.coverMode === 'pattern'
                        ? 'border-stone-900 bg-[#FAF8F4]'
                        : 'border-stone-200 hover:border-stone-300 bg-white'
                    }`}
                  >
                    <div className="text-xs font-bold text-stone-900">Pattern Reveal (Default)</div>
                    <div className="text-[11px] text-stone-500">Zero payload theme pattern</div>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setAppearanceModal((prev) =>
                        prev ? { ...prev, coverMode: 'image', error: '' } : null
                      )
                    }
                    className={`p-3 rounded-xl border text-left transition cursor-pointer ${
                      appearanceModal.coverMode === 'image'
                        ? 'border-stone-900 bg-[#FAF8F4]'
                        : 'border-stone-200 hover:border-stone-300 bg-white'
                    }`}
                  >
                    <div className="text-xs font-bold text-stone-900">Custom Cover Photo</div>
                    <div className="text-[11px] text-stone-500">Auto-optimized WebP photo</div>
                  </button>
                </div>

                {appearanceModal.coverMode === 'image' && (
                  <div className="rounded-xl border border-stone-200 bg-[#FAF8F4] p-4 space-y-3">
                    {(appearanceModal.optimizedCover?.dataUrl ||
                      appearanceModal.existingCoverUrl) && (
                      <div className="flex items-center gap-3">
                        <img
                          src={
                            appearanceModal.optimizedCover?.dataUrl ||
                            appearanceModal.existingCoverUrl
                          }
                          alt="Current wedding cover preview"
                          className="w-20 h-14 rounded-lg object-cover border border-stone-300"
                        />
                        <div className="text-[11px] text-stone-600">
                          {appearanceModal.optimizedCover
                            ? `Ready to upload: ${formatKbSize(
                                appearanceModal.optimizedCover.optimizedBytes
                              )} ${
                                appearanceModal.optimizedCover.mimeType === 'image/jpeg'
                                  ? 'JPEG'
                                  : 'WebP'
                              } (from ${formatKbSize(
                                appearanceModal.optimizedCover.originalBytes
                              )})`
                            : 'Currently saved CDN cover image'}
                        </div>
                      </div>
                    )}

                    <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-stone-50 border border-stone-300 text-xs font-semibold text-stone-800 cursor-pointer">
                      <Upload size={13} />
                      <span>
                        {appearanceModal.optimizing
                          ? 'Optimizing Image...'
                          : 'Choose & Optimize Cover Photo'}
                      </span>
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp,image/avif"
                        className="sr-only"
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          e.target.value = '';
                          handleAppearanceCoverFile(f);
                        }}
                      />
                    </label>
                  </div>
                )}
              </div>

              {appearanceModal.error && (
                <div className="rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs text-rose-700">
                  {appearanceModal.error}
                </div>
              )}
            </div>

            <div className="px-6 py-4 border-t border-stone-200 bg-stone-50 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setAppearanceModal(null)}
                className="px-4 py-2 rounded-xl border border-stone-300 bg-white text-xs font-semibold text-stone-700 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={appearanceModal.saving || appearanceModal.optimizing}
                className="px-5 py-2 rounded-xl bg-[#0F261F] hover:bg-[#17382E] text-[#E3C587] text-xs font-bold cursor-pointer disabled:opacity-60"
              >
                {appearanceModal.saving ? 'Saving Changes...' : 'Save Appearance'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
