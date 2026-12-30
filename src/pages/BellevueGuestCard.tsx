import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useDocumentMetadata } from '../hooks/useDocumentMetadata';
import {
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

export default function BellevueGuestCard() {
  const { guestSlug = '' } = useParams<{ guestSlug: string }>();
  const initialCard: BellevueCard | null =
    typeof window !== 'undefined' && (window as any).__INITIAL_BELLEVUE_CARD__?.slug === guestSlug
      ? (window as any).__INITIAL_BELLEVUE_CARD__
      : null;

  const [card, setCard] = useState<BellevueCard | null>(initialCard);
  const [loading, setLoading] = useState(!initialCard);

  useDocumentMetadata({
    title: card
      ? `For ${card.guestName} | Bellevue Chalets by Pushella`
      : 'Bellevue Chalets by Pushella',
    rawTitle: true,
    description: 'A personal greeting card from Bellevue Chalets by Pushella, Ambewela.',
    noindex: true,
  });

  useEffect(() => {
    (window as any).__PW_DISABLE_ADSENSE__ = true;
    if (initialCard) return;
    let active = true;
    setLoading(true);
    fetch(`/api/bellevue/cards?public=1&slug=${encodeURIComponent(guestSlug)}`)
      .then(async (res) => {
        if (!res.ok) return null;
        const data = await res.json();
        return data?.card || null;
      })
      .then((rec) => {
        if (active) {
          setCard(rec);
          setLoading(false);
        }
      })
      .catch(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [guestSlug, initialCard]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0F1412] flex flex-col items-center justify-center gap-4 px-6">
        <BellevueWordmark variant="gold" className="h-16 w-auto opacity-85" />
        <p className="text-[11px] uppercase tracking-[0.24em] text-[#C89B3C]">Loading your note…</p>
      </div>
    );
  }

  if (!card) {
    return (
      <div className="min-h-screen bg-[#0F1412] text-[#F4EFE4] flex flex-col items-center justify-center gap-5 px-6 text-center">
        <BellevueWordmark variant="gold" className="h-16 w-auto" />
        <h1 className="text-2xl font-serif font-normal">Guest Card Not Found</h1>
        <p className="text-sm text-[#9A9589] max-w-sm">
          This private greeting card link may have been removed or mistyped.
        </p>
      </div>
    );
  }

  const currentUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `https://preciouswishes.com/bellevuechalets/${card.slug}`;
  const shareMsgs: Record<string, string> = {
    birthday: `Happy Birthday ${card.guestName}! Bellevue Chalets by Pushella sent you a birthday card: ${currentUrl}`,
    honeymoon: `Congratulations ${card.guestName}! Warm honeymoon wishes from Bellevue Chalets by Pushella: ${currentUrl}`,
    anniversary: `Happy Anniversary ${card.guestName}! A special note from Bellevue Chalets by Pushella: ${currentUrl}`,
    welcome: `Welcome to Bellevue Chalets, ${card.guestName}! Open your personal welcome card: ${currentUrl}`,
    'thank-you': `Thank you for staying with us, ${card.guestName}! A warm note from Bellevue Chalets by Pushella: ${currentUrl}`,
    family: `Warm wishes for your stay, ${card.guestName}! Open your card from Bellevue Chalets by Pushella: ${currentUrl}`,
  };
  const shareMessage =
    shareMsgs[card.occasion] ||
    `A personal note for ${card.guestName} from Bellevue Chalets by Pushella, Ambewela: ${currentUrl}`;

  return (
    <div className="min-h-screen relative bg-[#0F1412] text-[#F4EFE4] font-sans overflow-x-clip flex flex-col">
      {/* Full-bleed misty Ambewela chalets atmosphere */}
      <img
        src="/assets/bellevue/chalets-hero.webp"
        srcSet="/assets/bellevue/chalets-hero-800w.webp 800w, /assets/bellevue/chalets-hero.webp 1400w"
        sizes="100vw"
        alt="Bellevue Chalets by Pushella, Ambewela"
        className="fixed inset-0 w-full h-full object-cover opacity-35 pointer-events-none select-none"
      />
      <div className="fixed inset-0 bg-gradient-to-b from-[#0C110F]/80 via-[#0C110F]/65 to-[#0C110F]/92 pointer-events-none" />

      {/* Top Bar with Exact Bellevue Logo */}
      <header className="relative z-10 px-5 sm:px-8 py-4 flex items-center justify-between gap-4 border-b border-[#C89B3C]/20 bg-[#0F1412]/80 backdrop-blur-sm">
        <BellevueWordmark variant="gold" className="h-12 sm:h-14 w-auto shrink-0" />
      </header>

      <main className="relative z-10 flex-1 flex items-center justify-center px-4 sm:px-6 py-8 sm:py-12">
        <div className="w-full max-w-xl space-y-6 animate-fadeIn">
          <article className="bg-[#FAF7F0] text-[#1C1A17] border border-[#D4C4A2] p-2.5 sm:p-3 shadow-2xl">
            <div className="border border-[#C89B3C]/50 px-6 sm:px-10 py-10 sm:py-12 text-center space-y-5">
              <h1 className="text-3xl sm:text-5xl font-serif font-normal text-[#1C1A17] leading-tight">
                Dear {card.guestName}
              </h1>

              <div className="w-14 h-px bg-[#C89B3C] mx-auto" />

              <h2 className="text-xl sm:text-2xl font-serif italic text-[#4D3F2A]">
                {card.headline}
              </h2>

              <p className="text-[15px] sm:text-base text-[#4A453E] leading-[1.75] max-w-md mx-auto whitespace-pre-line">
                {card.message}
              </p>

              {card.chaletNote && (
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#6F5C3B] pt-1">
                  {card.chaletNote}
                </p>
              )}

              <div className="pt-6 border-t border-[#E4DAC4] space-y-1">
                <p className="text-xs font-serif italic text-[#5C5346]">With warm regards,</p>
                <p className="text-xs uppercase tracking-[0.2em] text-[#1C1A17] font-semibold">
                  {card.signOff}
                </p>
              </div>
            </div>
          </article>

          {/* Dedicated WhatsApp & iMessage Share Actions */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
            <a
              href={`https://wa.me/?text=${encodeURIComponent(shareMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[46px] px-5 bg-[#25D366] hover:bg-[#1FBA59] text-white text-xs font-bold uppercase tracking-[0.14em] flex items-center justify-center gap-2 transition"
            >
              <WhatsAppIcon size={18} />
              <span>Share on WhatsApp</span>
            </a>
            <a
              href={`sms:&body=${encodeURIComponent(shareMessage)}`}
              className="min-h-[46px] px-5 bg-[#0A84FF] hover:bg-[#0071E3] text-white text-xs font-bold uppercase tracking-[0.14em] flex items-center justify-center gap-2 transition"
            >
              <IMessageIcon size={18} />
              <span>Share via iMessage</span>
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
