import React, { useMemo, useState } from 'react';
import { Check, Copy, ArrowRight, MessageCircle } from 'lucide-react';
import type { CardDesign, CardElement } from '../types';
import { createShortCard } from '../lib/cardApi';
import { trackCustomEvent } from '../hooks/usePageTracker';
import { globalSynth } from '../utils/audioSynth';
import {
  ALL_TEMPLATES_INCLUDING_LEGACY,
  findTemplateById,
  getDefaultTemplateForOccasion,
} from '../data/templatesCatalog';
import { CardTemplatePreview } from './CardTemplatePreview';

interface RecipientReturnCardProps {
  originalDesign?: CardDesign | null;
  originalCardType?: string;
  senderName?: string;
  recipientName?: string;
  defaultOccasion?: string;
}

const FESTIVAL_OCCASIONS = new Set([
  'new-year',
  'newyear',
  'holidays',
  'holiday',
  'holidays-christmas',
  'christmas',
  'avurudu',
  'vesak',
  'pongal',
  'diwali',
  'deepawali',
  'eid',
  'ramadan',
  'halloween',
  'valentines',
]);

function isFestivalOccasion(occasion?: string | null): boolean {
  const norm = (occasion || '').toLowerCase().trim();
  return FESTIVAL_OCCASIONS.has(norm);
}

function findMatchingTemplateId(design?: CardDesign | null, defaultOccasion?: string): {
  templateId?: string;
  baseDesign: CardDesign;
  isSameFestivalReply: boolean;
} {
  const occ = design?.occasion || defaultOccasion || '';
  const isFestival = isFestivalOccasion(occ);

  // Non-festival occasions (birthday, wedding, anniversary, congratulations, etc.) reply with a Thank You card
  if (!isFestival) {
    const thankYouTpl = getDefaultTemplateForOccasion('thank-you');
    return {
      templateId: thankYouTpl.id,
      baseDesign: {
        ...JSON.parse(JSON.stringify(thankYouTpl.design)),
        templateId: thankYouTpl.id,
        occasion: 'thank-you',
        musicTrack: thankYouTpl.design.musicTrack || 'thankyou',
      },
      isSameFestivalReply: false,
    };
  }

  // Festivals keep the exact same card design, colours and music
  if (design?.templateId) {
    const byId = findTemplateById(design.templateId);
    if (byId) {
      return { templateId: byId.id, baseDesign: design, isSameFestivalReply: true };
    }
  }

  if (design) {
    if (design.backgroundImage) {
      const byBg = ALL_TEMPLATES_INCLUDING_LEGACY.find(
        (t) => t.design.backgroundImage === design.backgroundImage
      );
      if (byBg) {
        return { templateId: byBg.id, baseDesign: design, isSameFestivalReply: true };
      }
    }

    if (design.layoutVariant && design.occasion) {
      const byVariant = ALL_TEMPLATES_INCLUDING_LEGACY.find(
        (t) =>
          t.design.layoutVariant === design.layoutVariant &&
          t.occasion === design.occasion
      );
      if (byVariant) {
        return { templateId: byVariant.id, baseDesign: design, isSameFestivalReply: true };
      }
    }

    if (design.layoutVariant) {
      const byVariantOnly = ALL_TEMPLATES_INCLUDING_LEGACY.find(
        (t) => t.design.layoutVariant === design.layoutVariant
      );
      if (byVariantOnly) {
        return { templateId: byVariantOnly.id, baseDesign: design, isSameFestivalReply: true };
      }
    }
  }

  // Fallback: same occasion's default active template (never Christmas)
  const fallback = getDefaultTemplateForOccasion(occ);
  return {
    templateId: fallback.id,
    baseDesign: design
      ? {
          ...fallback.design,
          ...design,
          occasion:
            design.occasion === 'christmas' || design.occasion === 'holidays-christmas'
              ? fallback.design.occasion
              : design.occasion || fallback.design.occasion,
          musicTrack:
            design.musicTrack && design.musicTrack !== 'christmas'
              ? design.musicTrack
              : fallback.design.musicTrack,
          elements:
            Array.isArray(design.elements) && design.elements.length > 0
              ? design.elements
              : fallback.design.elements,
        }
      : fallback.design,
    isSameFestivalReply: true,
  };
}

function updateMessageInElements(
  elements: CardElement[],
  newMessage: string,
  fromName: string,
  toName: string
): CardElement[] {
  const cloned: CardElement[] = JSON.parse(JSON.stringify(elements || []));
  const textEls = cloned.filter((el) => el.type === 'text');

  if (textEls.length === 0) {
    if (newMessage.trim()) {
      cloned.push({
        id: 'reply_msg',
        type: 'text',
        x: 50,
        y: 52,
        width: 360,
        rotation: 0,
        zIndex: 4,
        text: newMessage,
        fontFamily: 'font-serif',
        fontSize: 16,
        color: '#292524',
        align: 'center',
      });
    }
    return cloned;
  }

  // Identify the body/message element carefully so headlines like "2027" stay intact
  let msgEl =
    textEls.find((el) => /msg|message|body/i.test(el.id)) ||
    textEls.find(
      (el) =>
        (el.text || '').length > 28 &&
        !/happy new year|merry christmas|season.?s greetings/i.test((el.text || '').trim())
    );

  if (!msgEl) {
    const largestFont = Math.max(...textEls.map((el) => el.fontSize || 0));
    msgEl =
      textEls.find((el) => (el.fontSize || 0) < largestFont && (el.text || '').length > 8) ||
      textEls[textEls.length - 1];
  }

  if (msgEl) {
    msgEl.text = newMessage.trim() || 'Write your reply note here.';
  }

  // Gently refresh a signature line if one exists
  const signEl = textEls.find(
    (el) => el !== msgEl && /sign/i.test(el.id)
  );
  if (signEl && fromName.trim()) {
    signEl.text = `With warmth, ${fromName.trim()}`;
  }

  // Keep recipient greeting line crisp if one explicitly starts with Dear/For
  const greetEl = textEls.find(
    (el) => el !== msgEl && /^(dear|dearest|for)\s+/i.test((el.text || '').trim())
  );
  if (greetEl && toName.trim()) {
    greetEl.text = `For ${toName.trim()}`;
  }

  return cloned;
}

export default function RecipientReturnCard({
  originalDesign,
  originalCardType,
  senderName,
  recipientName,
  defaultOccasion = 'birthday',
}: RecipientReturnCardProps) {
  const cleanOriginalSender = (senderName || originalDesign?.senderName || '').trim();
  const displaySender =
    cleanOriginalSender && cleanOriginalSender !== 'Untitled Card' && cleanOriginalSender !== 'Someone'
      ? cleanOriginalSender
      : 'your friend';
  const cleanOriginalRecipient = (recipientName || originalDesign?.recipientName || '').trim();

  const { templateId: matchedTemplateId, baseDesign, isSameFestivalReply } = useMemo(
    () => findMatchingTemplateId(originalDesign, defaultOccasion),
    [originalDesign, defaultOccasion]
  );

  const [isOpen, setIsOpen] = useState(false);
  // Swap names by default: reply "To" = original sender, reply "From" = original recipient
  const [toName, setToName] = useState(cleanOriginalSender);
  const [fromName, setFromName] = useState(cleanOriginalRecipient);
  const [returnMessage, setReturnMessage] = useState(
    isSameFestivalReply ? '' : 'Thank you so much for your thoughtful card. It truly made my day.'
  );
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedLink, setGeneratedLink] = useState('');
  const [saveError, setSaveError] = useState('');
  const [isCopied, setIsCopied] = useState(false);

  const replyPreviewDesign = useMemo<CardDesign>(() => {
    const fallbackNote = returnMessage.trim()
      ? returnMessage
      : 'Your reply message will appear right here on the card.';
    const clonedBase: CardDesign = JSON.parse(JSON.stringify(baseDesign));
    return {
      ...clonedBase,
      templateId: matchedTemplateId || clonedBase.templateId,
      senderName: fromName.trim() || undefined,
      recipientName: toName.trim() || undefined,
      coverTitle: clonedBase.coverTitle,
      coverSubtitle: fromName.trim()
        ? `A note back from ${fromName.trim()}`
        : clonedBase.coverSubtitle,
      elements: updateMessageInElements(
        clonedBase.elements || [],
        fallbackNote,
        fromName,
        toName
      ),
    };
  }, [baseDesign, matchedTemplateId, fromName, toName, returnMessage]);

  const chooseDifferentDesignUrl = useMemo(() => {
    const params = new URLSearchParams();
    if (matchedTemplateId) params.set('template', matchedTemplateId);
    if (toName.trim()) params.set('to', toName.trim());
    if (fromName.trim()) params.set('from', fromName.trim());
    const qs = params.toString();
    return qs ? `/create?${qs}` : '/create';
  }, [matchedTemplateId, toName, fromName]);

  const handleCreateReturnCard = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanMessage = returnMessage.trim();
    if (!cleanMessage) return;

    const finalFrom = fromName.trim() || 'A friend';
    const finalTo = toName.trim() || (cleanOriginalSender || 'Friend');

    setIsGenerating(true);
    setSaveError('');

    const finalDesign: CardDesign = {
      ...replyPreviewDesign,
      senderName: finalFrom,
      recipientName: finalTo,
      elements: updateMessageInElements(
        baseDesign.elements || [],
        cleanMessage,
        finalFrom,
        finalTo
      ),
    };

    const resolvedCardType =
      originalCardType && originalCardType !== 'christmas' ? originalCardType : 'studio';

    const result = await createShortCard({
      cardType: resolvedCardType as any,
      recipientName: finalTo,
      senderName: finalFrom,
      title: finalDesign.coverTitle,
      message: cleanMessage,
      occasion: finalDesign.occasion,
      themeId: finalDesign.themeId || finalDesign.layoutVariant,
      fontPairing: finalDesign.fontPairing,
      mediaUrls: finalDesign.mediaUrls,
      design: finalDesign,
    });

    if (!result.savedRemotely) {
      setSaveError('We could not save your reply card right now. Please check your connection and try again.');
      setIsGenerating(false);
      return;
    }

    setGeneratedLink(result.url);
    trackCustomEvent('card_created', {
      path: '/return-card',
      cardId: result.slug,
      channel: 'return_card',
    });
    setIsGenerating(false);

    if (finalDesign.musicTrack && finalDesign.musicTrack !== 'none' && finalDesign.musicTrack !== 'custom') {
      try {
        globalSynth.playMelody(
          finalDesign.musicTrack as any,
          (finalDesign.musicInstrument || 'celeste') as any
        );
      } catch {}
    }
  };

  const copyLink = () => {
    if (!generatedLink) return;
    navigator.clipboard.writeText(generatedLink).then(() => {
      setIsCopied(true);
      trackCustomEvent('card_shared', { path: '/return-card', channel: 'copy' });
      setTimeout(() => setIsCopied(false), 2500);
    });
  };

  const shareWhatsApp = () => {
    if (!generatedLink) return;
    trackCustomEvent('card_shared', { path: '/return-card', channel: 'whatsapp' });
    const targetName = toName.trim() || displaySender;
    const text = encodeURIComponent(
      isSameFestivalReply
        ? `Hi ${targetName}, I sent the same card back to you on PreciousWishes. Open it here: ${generatedLink}`
        : `Hi ${targetName}, I sent a thank you card back to you on PreciousWishes. Open it here: ${generatedLink}`
    );
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
  };

  return (
    <section
      aria-label="Send a card back"
      className="w-full max-w-3xl mx-auto mt-10 rounded-3xl border border-[#DFD8CA] bg-[#FFFDF9] shadow-[0_18px_48px_-24px_rgba(24,22,21,0.22)] text-[#181615] font-sans overflow-hidden"
    >
      {!isOpen ? (
        <div className="p-6 sm:p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div className="space-y-1 text-left">
            <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#8C7350]">
              {isSameFestivalReply ? 'Reply in kind' : 'Say thank you'}
            </p>
            <h2 className="text-lg sm:text-xl font-serif font-medium text-[#181615] leading-snug">
              {isSameFestivalReply
                ? `Send the same card back to ${displaySender}`
                : `Send a thank you card back to ${displaySender}`}
            </h2>
            <p className="text-xs text-[#6B6257] leading-relaxed">
              {isSameFestivalReply
                ? 'Same design, colours and music. Just write your own note.'
                : 'Send a warm thank you card back with your own note.'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              trackCustomEvent('return_card_clicked', {
                path: window.location.pathname,
                channel: 'card_view',
              });
              setIsOpen(true);
            }}
            className="w-full sm:w-auto px-6 py-3 rounded-full bg-[#181615] hover:bg-[#2C2825] text-[#FAF7F2] font-semibold text-xs tracking-wide transition cursor-pointer shrink-0 inline-flex items-center justify-center gap-2 shadow-xs"
          >
            <span>Send it back</span>
            <ArrowRight size={13} />
          </button>
        </div>
      ) : (
        <div className="p-5 sm:p-7 lg:p-8 space-y-6 animate-fadeIn">
          <div className="flex items-start justify-between gap-4 border-b border-[#EAE3D5] pb-4">
            <div className="space-y-0.5 text-left">
              <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#8C7350]">
                {isSameFestivalReply ? 'Reply with the same design' : 'Thank you reply'}
              </p>
              <h2 className="text-xl sm:text-2xl font-serif font-medium text-[#181615]">
                {isSameFestivalReply
                  ? `Send the same card back to ${displaySender}`
                  : `Send a thank you card back to ${displaySender}`}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="text-xs font-medium text-[#6B6257] hover:text-[#181615] transition cursor-pointer pt-1"
            >
              Close
            </button>
          </div>

          {/* Preview on top (mobile), beside form (desktop) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-start">
            <div className="md:col-span-5 flex flex-col items-center">
              <div className="w-full max-w-[260px] rounded-2xl overflow-hidden border border-[#DFD8CA] shadow-[0_14px_34px_-16px_rgba(24,22,21,0.3)] bg-white">
                <CardTemplatePreview
                  design={replyPreviewDesign}
                  templateId={matchedTemplateId}
                  fullPreview={true}
                  fullResolution={true}
                  showHoverOverlay={false}
                  showTitleOverlay={false}
                  className="rounded-none border-0 shadow-none hover:shadow-none cursor-default"
                />
              </div>
              <p className="mt-2.5 text-[11px] text-[#6B6257] text-center">
                Live preview of the card {toName.trim() || displaySender} will receive
              </p>
            </div>

            <form onSubmit={handleCreateReturnCard} className="md:col-span-7 space-y-4 text-left">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="space-y-1">
                  <label htmlFor="return-card-to" className="text-[11px] font-semibold text-[#3C352E] block">
                    To
                  </label>
                  <input
                    id="return-card-to"
                    type="text"
                    value={toName}
                    onChange={(e) => setToName(e.target.value)}
                    placeholder={displaySender}
                    maxLength={60}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D8CFC0] rounded-xl text-[#181615] placeholder-[#9B9185] focus:outline-none focus:border-[#181615] transition"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="return-card-from" className="text-[11px] font-semibold text-[#3C352E] block">
                    From
                  </label>
                  <input
                    id="return-card-from"
                    type="text"
                    value={fromName}
                    onChange={(e) => setFromName(e.target.value)}
                    placeholder="Your name"
                    maxLength={60}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D8CFC0] rounded-xl text-[#181615] placeholder-[#9B9185] focus:outline-none focus:border-[#181615] transition"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label htmlFor="return-card-message" className="text-[11px] font-semibold text-[#3C352E] block">
                  Your message
                </label>
                <textarea
                  id="return-card-message"
                  rows={4}
                  required
                  value={returnMessage}
                  onChange={(e) => setReturnMessage(e.target.value)}
                  maxLength={400}
                  placeholder={`Write a note back to ${toName.trim() || displaySender}...`}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D8CFC0] rounded-xl text-[#181615] placeholder-[#9B9185] focus:outline-none focus:border-[#181615] transition leading-relaxed resize-none"
                />
              </div>

              {saveError && (
                <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5">
                  {saveError}
                </p>
              )}

              <div className="space-y-2.5 pt-1">
                <button
                  type="submit"
                  disabled={isGenerating || !returnMessage.trim()}
                  className="w-full py-3 rounded-full bg-[#181615] hover:bg-[#2C2825] text-[#FAF7F2] font-semibold text-xs tracking-wide transition cursor-pointer inline-flex items-center justify-center gap-2 disabled:opacity-45 disabled:cursor-not-allowed shadow-xs"
                >
                  <span>{isGenerating ? 'Saving your card...' : 'Send it back'}</span>
                  {!isGenerating && <ArrowRight size={13} />}
                </button>

                <div className="text-center">
                  <a
                    href={chooseDifferentDesignUrl}
                    className="inline-block text-xs font-medium text-[#6B6257] hover:text-[#181615] underline underline-offset-4 transition"
                  >
                    Choose a different design
                  </a>
                </div>
              </div>

              {generatedLink && (
                <div className="p-4 rounded-2xl bg-[#F6F2EA] border border-[#DFD8CA] space-y-3 mt-2 animate-fadeIn">
                  <p className="text-xs font-semibold text-[#181615] flex items-center gap-1.5">
                    <Check size={14} className="text-emerald-700" />
                    <span>Your reply card is ready to share</span>
                  </p>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      readOnly
                      value={generatedLink}
                      className="flex-1 min-w-0 px-3 py-2 bg-white border border-[#D8CFC0] rounded-xl text-xs font-mono text-[#181615] select-all"
                    />
                    <div className="flex gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={copyLink}
                        className="px-3.5 py-2 bg-[#181615] hover:bg-[#2C2825] text-white font-semibold rounded-xl text-xs inline-flex items-center gap-1.5 cursor-pointer transition"
                      >
                        {isCopied ? <Check size={13} /> : <Copy size={13} />}
                        <span>{isCopied ? 'Copied' : 'Copy'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={shareWhatsApp}
                        className="px-3.5 py-2 bg-[#25D366] hover:bg-[#20ba5a] text-stone-950 font-semibold rounded-xl text-xs inline-flex items-center gap-1.5 cursor-pointer transition"
                      >
                        <MessageCircle size={13} />
                        <span>WhatsApp</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
