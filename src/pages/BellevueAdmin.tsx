import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Copy, Check, ExternalLink, LogOut, Trash2, Send } from 'lucide-react';
import { useDocumentMetadata } from '../hooks/useDocumentMetadata';
import {
  BELLEVUE_OCCASION_LIST,
  BELLEVUE_MUSIC_OPTIONS,
  BellevueWordmark,
  IMessageIcon,
  WhatsAppIcon,
} from '../components/bellevue/BellevueBrand';

interface BellevueCard {
  slug: string;
  guestName: string;
  occasion: string;
  headline: string;
  message: string;
  chaletNote: string;
  signOff: string;
  musicTrack: string;
  createdAt: string;
}

function previewSlug(name: string): string {
  return (
    name
      .toLowerCase()
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 48) || 'guest-name'
  );
}

export default function BellevueAdmin() {
  const navigate = useNavigate();
  const [authChecked, setAuthChecked] = useState(false);
  const [username, setUsername] = useState('');

  // Form state
  const [guestName, setGuestName] = useState('');
  const [occasion, setOccasion] = useState('birthday');
  const [headline, setHeadline] = useState(BELLEVUE_OCCASION_LIST[0].defaultHeadline);
  const [message, setMessage] = useState(BELLEVUE_OCCASION_LIST[0].defaultMessage);
  const [chaletNote, setChaletNote] = useState('');
  const [signOff, setSignOff] = useState('Bellevue Chalets by Pushella');
  const [musicTrack, setMusicTrack] = useState(BELLEVUE_OCCASION_LIST[0].defaultMusic);

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [createdCard, setCreatedCard] = useState<BellevueCard | null>(null);
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);
  const [recentCards, setRecentCards] = useState<BellevueCard[]>([]);

  useDocumentMetadata({
    title: 'Bellevue Chalets Studio',
    rawTitle: true,
    description: 'Private guest card studio.',
    noindex: true,
  });

  useEffect(() => {
    (window as any).__PW_DISABLE_ADSENSE__ = true;
    let active = true;
    fetch('/api/bellevue/admin?action=me', { credentials: 'include' })
      .then(async (res) => {
        if (!res.ok) {
          navigate('/admin', { replace: true });
          return;
        }
        const data = await res.json();
        if (active && data?.authenticated && data?.role === 'bellevue') {
          setUsername(data.username || 'bellevueambewela');
          setAuthChecked(true);
          loadCards();
        } else {
          navigate('/admin', { replace: true });
        }
      })
      .catch(() => navigate('/admin', { replace: true }));
    return () => {
      active = false;
    };
  }, [navigate]);

  const loadCards = () => {
    fetch('/api/bellevue/cards', { credentials: 'include' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.cards && Array.isArray(data.cards)) {
          setRecentCards(data.cards);
        }
      })
      .catch(() => {});
  };

  const handleSelectOccasion = (occId: string) => {
    const cfg = BELLEVUE_OCCASION_LIST.find((o) => o.id === occId);
    setOccasion(occId);
    if (cfg) {
      setHeadline(cfg.defaultHeadline);
      setMessage(cfg.defaultMessage);
      setMusicTrack(cfg.defaultMusic);
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!guestName.trim()) {
      setError('Please enter the guest name.');
      return;
    }
    setSaving(true);
    try {
      const res = await fetch('/api/bellevue/cards', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          guestName: guestName.trim(),
          occasion,
          headline: headline.trim(),
          message: message.trim(),
          chaletNote: chaletNote.trim(),
          signOff: signOff.trim(),
          musicTrack,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || 'Could not create guest card.');
        setSaving(false);
        return;
      }
      setCreatedCard(data.card);
      setRecentCards((prev) => [data.card, ...prev.filter((c) => c.slug !== data.card.slug)]);
    } catch {
      setError('Network error while saving guest card.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (slug: string) => {
    const res = await fetch(`/api/bellevue/cards?slug=${encodeURIComponent(slug)}`, {
      method: 'DELETE',
      credentials: 'include',
    });
    if (res.ok) {
      setRecentCards((prev) => prev.filter((c) => c.slug !== slug));
      if (createdCard?.slug === slug) setCreatedCard(null);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/bellevue/admin?action=logout', { method: 'POST', credentials: 'include' });
    navigate('/admin', { replace: true });
  };

  const getFullUrl = (slug: string) => {
    const origin =
      typeof window !== 'undefined' && window.location.origin
        ? window.location.origin
        : 'https://preciouswishes.com';
    return `${origin}/bellevuechalets/${slug}`;
  };

  const shareText = (card: BellevueCard) =>
    `Dear ${card.guestName}, warm wishes from Bellevue Chalets by Pushella, Ambewela. Open your personal card here: ${getFullUrl(card.slug)}`;

  const handleCopy = (slug: string) => {
    navigator.clipboard?.writeText(getFullUrl(slug)).then(() => {
      setCopiedSlug(slug);
      setTimeout(() => setCopiedSlug(null), 2000);
    });
  };

  if (!authChecked) {
    return (
      <div className="min-h-screen bg-[#0F1412] flex items-center justify-center text-[#C89B3C] text-xs uppercase tracking-[0.22em]">
        Verifying session…
      </div>
    );
  }

  const activeOccasion = BELLEVUE_OCCASION_LIST.find((o) => o.id === occasion) || BELLEVUE_OCCASION_LIST[0];

  return (
    <div className="min-h-screen bg-[#0F1412] text-[#F4EFE4] font-sans">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-[#0F1412]/95 backdrop-blur-md border-b border-[#2A332E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <BellevueWordmark variant="gold" className="h-10 w-auto shrink-0" />
            <span className="hidden sm:inline-block text-[10px] uppercase tracking-[0.22em] text-[#9A9589] border-l border-[#2A332E] pl-3">
              Guest Card Studio
            </span>
          </div>
          <div className="flex items-center gap-3 text-xs shrink-0">
            <span className="hidden md:inline text-[#9A9589]">{username}</span>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3 py-2 border border-[#2A332E] hover:border-[#C89B3C] text-[#DFD8C8] text-[11px] uppercase tracking-[0.14em] transition cursor-pointer"
            >
              <LogOut size={13} />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-8 sm:py-12 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* LEFT: Composer Form */}
          <section className="lg:col-span-6 bg-[#151B18] border border-[#2A332E] p-6 sm:p-8 space-y-6">
            <div className="space-y-1 border-b border-[#2A332E] pb-4">
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#C89B3C]">Ambewela · Private Portal</p>
              <h1 className="text-2xl sm:text-3xl font-serif font-normal text-[#F7F3EA]">
                Send a Guest Card
              </h1>
            </div>

            <form onSubmit={handleCreate} className="space-y-5">
              {/* Guest Name */}
              <div className="space-y-1.5">
                <label className="block text-[11px] uppercase tracking-[0.18em] text-[#B8B1A2]">
                  Guest Name
                </label>
                <input
                  type="text"
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="e.g. Maya Fernando"
                  className="w-full px-4 py-3 bg-[#0F1412] border border-[#2E3833] focus:border-[#C89B3C] text-[#F7F3EA] text-sm outline-none transition"
                />
                <p className="text-[11px] text-[#8E968F] font-mono truncate">
                  preciouswishes.com/bellevuechalets/{previewSlug(guestName)}
                </p>
              </div>

              {/* Occasion Selector */}
              <div className="space-y-2">
                <label className="block text-[11px] uppercase tracking-[0.18em] text-[#B8B1A2]">
                  Occasion
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {BELLEVUE_OCCASION_LIST.map((occ) => (
                    <button
                      key={occ.id}
                      type="button"
                      onClick={() => handleSelectOccasion(occ.id)}
                      className={`px-3 py-2.5 text-xs border transition cursor-pointer text-left ${
                        occasion === occ.id
                          ? 'border-[#C89B3C] bg-[#C89B3C]/15 text-[#F3DE9D] font-semibold'
                          : 'border-[#2E3833] bg-[#0F1412] text-[#B8B1A2] hover:border-[#6F7C72]'
                      }`}
                    >
                      {occ.shortLabel}
                    </button>
                  ))}
                </div>
              </div>

              {/* Headline */}
              <div className="space-y-1.5">
                <label className="block text-[11px] uppercase tracking-[0.18em] text-[#B8B1A2]">
                  Card Headline
                </label>
                <input
                  type="text"
                  value={headline}
                  onChange={(e) => setHeadline(e.target.value)}
                  className="w-full px-4 py-2.5 bg-[#0F1412] border border-[#2E3833] focus:border-[#C89B3C] text-[#F7F3EA] text-sm outline-none transition"
                />
              </div>

              {/* Personal Message */}
              <div className="space-y-1.5">
                <label className="block text-[11px] uppercase tracking-[0.18em] text-[#B8B1A2]">
                  Personal Note
                </label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-4 py-3 bg-[#0F1412] border border-[#2E3833] focus:border-[#C89B3C] text-[#F7F3EA] text-sm leading-relaxed outline-none transition"
                />
              </div>

              {/* Chalet / Date & Music */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-[11px] uppercase tracking-[0.18em] text-[#B8B1A2]">
                    Chalet / Date (Optional)
                  </label>
                  <input
                    type="text"
                    value={chaletNote}
                    onChange={(e) => setChaletNote(e.target.value)}
                    placeholder="e.g. Chalet 02 · 30 Dec"
                    className="w-full px-3.5 py-2.5 bg-[#0F1412] border border-[#2E3833] focus:border-[#C89B3C] text-[#F7F3EA] text-sm outline-none transition"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-[11px] uppercase tracking-[0.18em] text-[#B8B1A2]">
                    Background Melody
                  </label>
                  <select
                    value={musicTrack}
                    onChange={(e) => setMusicTrack(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#0F1412] border border-[#2E3833] focus:border-[#C89B3C] text-[#F7F3EA] text-sm outline-none transition"
                  >
                    {BELLEVUE_MUSIC_OPTIONS.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Sign-off */}
              <div className="space-y-1.5">
                <label className="block text-[11px] uppercase tracking-[0.18em] text-[#B8B1A2]">
                  Sign-Off
                </label>
                <input
                  type="text"
                  value={signOff}
                  onChange={(e) => setSignOff(e.target.value)}
                  className="w-full px-4 py-2.5 bg-[#0F1412] border border-[#2E3833] focus:border-[#C89B3C] text-[#F7F3EA] text-sm outline-none transition"
                />
              </div>

              {error && (
                <p className="text-xs text-rose-300 bg-rose-950/50 border border-rose-700/60 px-3.5 py-2.5">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={saving}
                className="w-full min-h-[48px] bg-[#C89B3C] hover:bg-[#D7AB4E] disabled:opacity-50 text-[#0F1412] text-xs font-bold uppercase tracking-[0.18em] transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send size={14} />
                <span>{saving ? 'Creating Guest Link…' : 'Create Guest Card Link'}</span>
              </button>
            </form>

            {/* Created Share Panel with Dedicated WhatsApp & iMessage Icons */}
            {createdCard && (
              <div className="border border-[#C89B3C]/60 bg-[#0F1412] p-5 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#DFBA62] font-semibold">
                    Link Ready for {createdCard.guestName}
                  </span>
                  <a
                    href={getFullUrl(createdCard.slug)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] text-[#DFD8C8] hover:text-[#DFBA62] underline underline-offset-4"
                  >
                    <span>Open Card</span>
                    <ExternalLink size={12} />
                  </a>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    readOnly
                    value={getFullUrl(createdCard.slug)}
                    className="flex-1 px-3 py-2.5 bg-[#151B18] border border-[#2E3833] text-xs font-mono text-[#F4EFE4] select-all"
                  />
                  <button
                    type="button"
                    onClick={() => handleCopy(createdCard.slug)}
                    className="px-3.5 py-2.5 bg-[#2A332E] hover:bg-[#37423C] text-[#F7F3EA] text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer shrink-0"
                  >
                    {copiedSlug === createdCard.slug ? <Check size={14} /> : <Copy size={14} />}
                    <span>{copiedSlug === createdCard.slug ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(shareText(createdCard))}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[46px] bg-[#25D366] hover:bg-[#1FBA59] text-white text-xs font-bold uppercase tracking-[0.12em] flex items-center justify-center gap-2 transition"
                  >
                    <WhatsAppIcon size={18} />
                    <span>WhatsApp</span>
                  </a>
                  <a
                    href={`sms:&body=${encodeURIComponent(shareText(createdCard))}`}
                    className="min-h-[46px] bg-[#0A84FF] hover:bg-[#0071E3] text-white text-xs font-bold uppercase tracking-[0.12em] flex items-center justify-center gap-2 transition"
                  >
                    <IMessageIcon size={18} />
                    <span>iMessage</span>
                  </a>
                </div>
              </div>
            )}
          </section>

          {/* RIGHT: Live Preview */}
          <section className="lg:col-span-6 space-y-4">
            <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#9A9589]">
              <span>Live Guest Preview</span>
              <span>{activeOccasion.label}</span>
            </div>

            <div className="relative overflow-hidden border border-[#2A332E] bg-[#0C110F]">
              {/* Misty Ambewela hero banner */}
              <div className="relative h-56 sm:h-64 overflow-hidden">
                <img
                  src="/assets/bellevue/chalets-hero.webp"
                  srcSet="/assets/bellevue/chalets-hero-800w.webp 800w, /assets/bellevue/chalets-hero.webp 1400w"
                  sizes="(max-width: 1024px) 96vw, 600px"
                  alt="Bellevue Chalets by Pushella overlooking the misty hills of Ambewela"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C110F] via-[#0C110F]/30 to-[#0C110F]/45" />
                <div className="absolute inset-x-0 top-5 flex justify-center">
                  <BellevueWordmark variant="gold" className="h-14 w-auto drop-shadow" />
                </div>
              </div>

              {/* Ivory Stationery Card */}
              <div className="px-5 sm:px-8 pb-8 -mt-10 relative z-10">
                <div className="bg-[#FAF7F0] text-[#1C1A17] border border-[#D4C4A2] p-2">
                  <div className="border border-[#C89B3C]/45 px-6 py-8 text-center space-y-4">
                    <p className="text-[11px] uppercase tracking-[0.24em] text-[#6B5A3A]">
                      {activeOccasion.label}
                    </p>
                    <h2 className="text-3xl sm:text-4xl font-serif font-normal text-[#1C1A17] leading-tight">
                      Dear {guestName.trim() || 'Our Valued Guest'}
                    </h2>
                    <div className="w-12 h-px bg-[#C89B3C] mx-auto" />
                    <h3 className="text-lg font-serif italic text-[#4D3F2A]">{headline}</h3>
                    <p className="text-sm text-[#4A453E] leading-[1.7] max-w-md mx-auto whitespace-pre-line">
                      {message}
                    </p>
                    {chaletNote.trim() && (
                      <p className="text-[11px] uppercase tracking-[0.2em] text-[#6F5C3B] pt-1">
                        {chaletNote}
                      </p>
                    )}
                    <div className="pt-4 border-t border-[#E4DAC4]">
                      <p className="text-xs font-serif italic text-[#5C5346]">With warm regards,</p>
                      <p className="text-xs uppercase tracking-[0.18em] text-[#1C1A17] font-semibold mt-1">
                        {signOff || 'Bellevue Chalets by Pushella'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Recent Sent Guest Cards */}
        {recentCards.length > 0 && (
          <section className="space-y-4 border-t border-[#2A332E] pt-10">
            <h2 className="text-xl font-serif font-normal text-[#F7F3EA]">Recent Guest Cards</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {recentCards.map((c) => (
                <div
                  key={c.slug}
                  className="bg-[#151B18] border border-[#2A332E] p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.2em] text-[#C89B3C]">
                      <span>
                        {BELLEVUE_OCCASION_LIST.find((o) => o.id === c.occasion)?.shortLabel || c.occasion}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleDelete(c.slug)}
                        aria-label={`Delete card for ${c.guestName}`}
                        className="text-[#8E968F] hover:text-rose-400 transition cursor-pointer"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                    <h3 className="text-lg font-serif text-[#F7F3EA]">{c.guestName}</h3>
                    <p className="text-xs font-mono text-[#8E968F] truncate">/bellevuechalets/{c.slug}</p>
                  </div>
                  <div className="flex items-center gap-2 pt-2 border-t border-[#2A332E]">
                    <a
                      href={`https://wa.me/?text=${encodeURIComponent(shareText(c))}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Share ${c.guestName}'s card on WhatsApp`}
                      className="flex-1 min-h-[38px] bg-[#25D366] hover:bg-[#1FBA59] text-white text-[11px] font-bold flex items-center justify-center gap-1.5"
                    >
                      <WhatsAppIcon size={15} />
                      <span>WhatsApp</span>
                    </a>
                    <a
                      href={`sms:&body=${encodeURIComponent(shareText(c))}`}
                      aria-label={`Share ${c.guestName}'s card via iMessage`}
                      className="flex-1 min-h-[38px] bg-[#0A84FF] hover:bg-[#0071E3] text-white text-[11px] font-bold flex items-center justify-center gap-1.5"
                    >
                      <IMessageIcon size={15} />
                      <span>iMessage</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(c.slug)}
                      aria-label={`Copy link for ${c.guestName}`}
                      className="min-h-[38px] px-3 bg-[#2A332E] hover:bg-[#37423C] text-[#F7F3EA] cursor-pointer"
                    >
                      {copiedSlug === c.slug ? <Check size={14} /> : <Copy size={14} />}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
