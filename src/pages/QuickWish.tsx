import React, { useState, useMemo, useEffect } from 'react';
import { 
  Copy, 
  Check, 
  ArrowRight,
  CheckCircle2,
  QrCode,
  X,
  Eye
} from 'lucide-react';
import { useDocumentMetadata } from '../hooks/useDocumentMetadata';
import { QUICK_BUILD_TEMPLATES, QuickTemplate } from '../constants';
import { CardTemplatePreview } from '../components/CardTemplatePreview';
import { TemplatePreviewModal } from '../components/TemplatePreviewModal';
import { db, doc, setDoc } from '../lib/firebase';
import { globalSynth } from '../utils/audioSynth';
import { QUICK_WISH_THEMES_CONFIG, QuickWishData } from '../components/QuickWishUnwrapExperience';
import QuickWishUnwrapExperience from '../components/QuickWishUnwrapExperience';
import AdSenseBanner from '../components/AdSenseBanner';
import { PopularWishesDirectory } from '../components/PopularWishesDirectory';

const VIBE_OCCASIONS: Record<QuickWishData['quickWishType'], string[]> = {
  birthday_energetic: ['birthday'],
  cheer_up: ['getwell', 'sympathy'],
  good_luck: ['goodluck', 'graduation'],
  daily_sunshine: ['thankyou', 'mothersday'],
  super_proud: ['congratulations'],
};

export default function QuickWish() {
  const [senderName, setSenderName] = useState('');
  const [recipientName, setRecipientName] = useState('');
  const [selectedType, setSelectedType] = useState<QuickWishData['quickWishType']>('birthday_energetic');
  const [customMessage, setCustomMessage] = useState(QUICK_WISH_THEMES_CONFIG.birthday_energetic.defaultMessage);
  
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedLink, setGeneratedLink] = useState('');
  const [isCopied, setIsCopied] = useState(false);
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [showQrModal, setShowQrModal] = useState(false);
  const [previewModalTemplate, setPreviewModalTemplate] = useState<QuickTemplate | null>(null);

  // SEO Document Metadata
  useDocumentMetadata({
    title: 'Free Daily Wishes Platform: Wish Friends & Cheer People Up | PreciousWishes',
    description: 'Send energetic birthday wishes, good luck confetti with horns, and daily cheer-up cards in moments. Pick a vibe, select a template, and get an instant shareable 3D gift box link. 100% free with no sign-up.',
    keywords: 'wish friends, cheer people, cheerup a friend, free daily wishes, free wish platform, preciouswishes.com, birthday wish generator, good luck wish, online gift box unboxing, send wishes online'
  });

  const selectedConfig = QUICK_WISH_THEMES_CONFIG[selectedType];

  // 5 matching templates for the active vibe
  const matchingTemplates = useMemo(() => {
    const occs = VIBE_OCCASIONS[selectedType] || ['birthday'];
    return QUICK_BUILD_TEMPLATES.filter((t) => occs.includes(t.occasion)).slice(0, 5);
  }, [selectedType]);

  const [selectedTemplateId, setSelectedTemplateId] = useState<string>('');

  useEffect(() => {
    if (matchingTemplates.length > 0) {
      setSelectedTemplateId(matchingTemplates[0].id);
    }
  }, [selectedType, matchingTemplates]);

  const selectedTemplate = useMemo(() => {
    return matchingTemplates.find((t) => t.id === selectedTemplateId) || matchingTemplates[0];
  }, [matchingTemplates, selectedTemplateId]);

  const handleTypeSelect = (type: QuickWishData['quickWishType']) => {
    setSelectedType(type);
    setCustomMessage(QUICK_WISH_THEMES_CONFIG[type].defaultMessage);
    // Play preview sound
    try {
      if (QUICK_WISH_THEMES_CONFIG[type].soundType === 'horns') {
        globalSynth.playCelebrationHorns();
      } else {
        globalSynth.playCheerChime();
      }
    } catch {}
  };

  const handleGenerateAndCopyPreview = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();

    setIsGenerating(true);
    const wishId = 'qw_' + Math.random().toString(36).substring(2, 9);
    const finalSender = senderName.trim() || 'A Caring Friend';
    const finalRecipient = recipientName.trim();

    const tplBg = selectedTemplate?.design?.backgroundImage || '';

    const payload: QuickWishData = {
      id: wishId,
      senderName: finalSender,
      recipientName: finalRecipient,
      quickWishType: selectedType,
      customMessage: customMessage.trim() || selectedConfig.defaultMessage,
      templateId: selectedTemplate?.id,
      templateTitle: selectedTemplate?.title,
      templateBackgroundImage: tplBg,
      createdAt: new Date().toISOString()
    };

    // 1. Try Firebase Firestore
    try {
      await setDoc(doc(db, 'interactive_wishes', wishId), payload);
    } catch (err) {
      console.warn('Firestore fallback on quick wish:', err);
    }

    // 2. Try Server persistence
    try {
      await fetch('/api/interactive-wishes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
    } catch (err) {
      console.warn('Backend fallback on quick wish:', err);
    }

    // 3. Clean short URL
    const fullUrl = `${window.location.origin}/w/${wishId}`;
    setGeneratedLink(fullUrl);

    // 4. Copy instantly to clipboard
    try {
      await navigator.clipboard.writeText(fullUrl);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 3000);
    } catch (copyErr) {
      console.warn('Clipboard copy fallback:', copyErr);
    }

    setIsGenerating(false);

    // 5. Open preview modal immediately
    setShowPreviewModal(true);

    // Audio cue
    try {
      if (selectedConfig.soundType === 'horns') {
        globalSynth.playCelebrationHorns();
      } else {
        globalSynth.playCheerChime();
      }
    } catch {}
  };

  const handleCopyLink = () => {
    if (!generatedLink) return;
    navigator.clipboard.writeText(generatedLink).then(() => {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2500);
    });
  };

  const handleShareWhatsApp = () => {
    if (!generatedLink) return;
    const nameStr = recipientName.trim() ? `Hi ${recipientName.trim()}! ` : '';
    const text = encodeURIComponent(`${nameStr}I sent a special celebration gift box for you on PreciousWishes! Unwrap it here: ${generatedLink}`);
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
  };

  const handleShareTelegram = () => {
    if (!generatedLink) return;
    const text = encodeURIComponent(`Open your special celebration gift box on PreciousWishes: ${generatedLink}`);
    window.open(`https://t.me/share/url?url=${encodeURIComponent(generatedLink)}&text=${text}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#faf9f6] text-stone-900 font-sans selection:bg-amber-100 pb-16">
      
      {/* MINIMAL HERO SECTION */}
      <section className="pt-8 pb-5 px-4 sm:px-6 text-center">
        <div className="max-w-2xl mx-auto space-y-2">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif font-black text-stone-900 tracking-tight">
            Send an Interactive Wish
          </h1>
          <p className="text-xs sm:text-sm text-stone-500 font-light max-w-lg mx-auto leading-relaxed">
            Pick a vibe, select a template, and send an instant 3D gift box with music and confetti.
          </p>
        </div>
      </section>

      {/* CREATOR WIZARD - Strictly ordered: 1. Names -> 2. Vibes -> 3. Select Template -> 4. Message & Preview/Copy */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 mt-2">
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-stone-200/80 space-y-7">
          
          <form onSubmit={handleGenerateAndCopyPreview} className="space-y-7">
            
            {/* Step 1: Names (Both Optional) */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-stone-900 uppercase tracking-wider flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded-md bg-stone-900 text-white flex items-center justify-center text-[10px] font-bold">1</span>
                  <span>Names</span>
                </span>
                <span className="text-[11px] text-stone-400 font-light">Both optional — leave blank to send anonymously</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    Your Name (Optional)
                  </label>
                  <input
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="e.g. Alex (or leave empty)"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    Friend&apos;s Name (Optional)
                  </label>
                  <input
                    type="text"
                    value={recipientName}
                    onChange={(e) => setRecipientName(e.target.value)}
                    placeholder="e.g. Sam (or leave empty)"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 bg-white"
                  />
                </div>
              </div>
            </div>

            {/* Step 2: Celebration Vibe (No icons) */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-stone-900 uppercase tracking-wider flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded-md bg-stone-900 text-white flex items-center justify-center text-[10px] font-bold">2</span>
                  <span>Celebration Vibe</span>
                </span>
                <span className="text-[11px] text-stone-400 font-light">Pick a mood to update templates below</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {(Object.keys(QUICK_WISH_THEMES_CONFIG) as Array<QuickWishData['quickWishType']>).map((typeKey) => {
                  const item = QUICK_WISH_THEMES_CONFIG[typeKey];
                  const isSelected = selectedType === typeKey;

                  return (
                    <button
                      key={typeKey}
                      type="button"
                      onClick={() => handleTypeSelect(typeKey)}
                      className={`p-3.5 rounded-2xl border text-left transition cursor-pointer flex flex-col justify-between gap-1.5 relative ${
                        isSelected 
                          ? 'border-stone-900 bg-stone-50 ring-2 ring-stone-900/10 shadow-xs' 
                          : 'border-stone-200 hover:border-stone-300 bg-white'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="text-xs font-bold text-stone-950 font-serif">
                          {item.title}
                        </h4>
                        {isSelected && (
                          <span className="text-[9px] font-mono font-bold text-stone-900 uppercase tracking-wider bg-stone-200 px-1.5 py-0.5 rounded">
                            Selected
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-stone-500 font-light leading-snug">
                        {item.badge}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Select Template */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-stone-900 uppercase tracking-wider flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded-md bg-stone-900 text-white flex items-center justify-center text-[10px] font-bold">3</span>
                  <span>Select Template</span>
                </span>
                <span className="text-[11px] text-stone-400 font-light">Click card to select · Click Preview to view design</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4">
                {matchingTemplates.map((template) => {
                  const isSelected = selectedTemplateId === template.id;
                  return (
                    <div
                      key={template.id}
                      onClick={() => setSelectedTemplateId(template.id)}
                      className={`group relative rounded-2xl border overflow-hidden cursor-pointer transition-all duration-200 text-left flex flex-col justify-between bg-white ${
                        isSelected 
                          ? 'border-amber-600 ring-2 ring-amber-500/25 shadow-md -translate-y-0.5' 
                          : 'border-stone-200 hover:border-stone-400 hover:shadow-xs'
                      }`}
                    >
                      <div className="w-full aspect-[4/5] overflow-hidden bg-stone-100 relative">
                        <CardTemplatePreview
                          title={template.title}
                          design={template.design}
                          fullPreview={true}
                          priority={false}
                          showHoverOverlay={false}
                          className="rounded-none border-0 shadow-none pointer-events-none"
                        />
                        {isSelected && (
                          <div className="absolute top-2 right-2 bg-stone-950 text-white text-[9px] font-mono font-bold px-2 py-0.5 rounded-full shadow-sm flex items-center gap-1 z-20">
                            <Check size={10} className="text-emerald-400" />
                            <span>Active</span>
                          </div>
                        )}
                        {/* Hover Quick Preview Button Overlay */}
                        <div className="absolute inset-0 bg-stone-950/35 backdrop-blur-[1px] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-2 z-10">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setPreviewModalTemplate(template);
                            }}
                            className="px-3 py-1.5 rounded-xl bg-white text-stone-950 text-[11px] font-bold shadow-md flex items-center gap-1.5 transition active:scale-95 cursor-pointer hover:bg-stone-50"
                          >
                            <Eye size={12} className="text-amber-600" />
                            <span>Preview</span>
                          </button>
                        </div>
                      </div>

                      <div className="p-2.5 space-y-1 bg-white border-t border-stone-100">
                        <p className="text-xs font-bold text-stone-900 line-clamp-2 min-h-[32px] font-serif leading-snug">
                          {template.title}
                        </p>
                        <div className="flex items-center justify-between gap-1 pt-0.5">
                          <span className="text-[10px] font-mono text-amber-800 bg-amber-50/90 border border-amber-200/50 px-1.5 py-0.5 rounded capitalize truncate">
                            {template.tag || template.occasion}
                          </span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setPreviewModalTemplate(template);
                            }}
                            className="text-[11px] text-stone-500 hover:text-stone-900 font-semibold px-1.5 py-0.5 hover:bg-stone-100 rounded flex items-center gap-1 cursor-pointer transition"
                            title="Preview full card"
                          >
                            <Eye size={11} />
                            <span>Preview</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Card Message & Action Button */}
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-stone-900 uppercase tracking-wider flex items-center gap-1.5">
                    <span className="w-5 h-5 rounded-md bg-stone-900 text-white flex items-center justify-center text-[10px] font-bold">4</span>
                    <span>Card Message</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setCustomMessage(selectedConfig.defaultMessage)}
                    className="text-[11px] text-amber-600 hover:text-amber-700 font-semibold cursor-pointer"
                  >
                    Reset to default
                  </button>
                </div>

                <textarea
                  rows={3}
                  value={customMessage}
                  onChange={(e) => setCustomMessage(e.target.value)}
                  placeholder="Write your greeting message..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 bg-white leading-relaxed"
                />
              </div>

              {/* Action Buttons: Preview Card & Copy Link */}
              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setShowPreviewModal(true)}
                  className="flex-1 py-3.5 px-4 rounded-2xl border border-stone-300 hover:border-stone-800 bg-white hover:bg-stone-50 text-stone-900 font-bold text-xs sm:text-sm transition cursor-pointer flex items-center justify-center gap-2 shadow-2xs active:scale-[0.99]"
                >
                  <Eye size={15} className="text-amber-600" />
                  <span>Preview Card ({selectedTemplate?.title ? selectedTemplate.title.slice(0, 16) + '...' : 'Gift Box'})</span>
                </button>

                <button
                  type="submit"
                  disabled={isGenerating}
                  className="flex-1 py-3.5 px-5 rounded-2xl bg-stone-950 hover:bg-stone-850 active:scale-[0.99] text-white font-bold text-xs sm:text-sm shadow-md transition cursor-pointer flex items-center justify-center gap-2 group"
                >
                  {isGenerating ? (
                    <span>Generating Gift Box...</span>
                  ) : (
                    <>
                      <span>Show Preview & Copy Link</span>
                      <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
                    </>
                  )}
                </button>
              </div>
            </div>

          </form>

          {/* Generated Shareable Output Box */}
          {generatedLink && (
            <div className="p-5 rounded-2xl bg-stone-50 border border-stone-200 space-y-4 animate-fadeIn">
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-emerald-800 text-xs font-bold">
                  <CheckCircle2 size={16} className="text-emerald-600" />
                  <span>Link copied to clipboard! Ready to share:</span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowPreviewModal(true)}
                  className="text-xs text-amber-700 hover:text-amber-900 font-bold underline cursor-pointer"
                >
                  Open Preview
                </button>
              </div>

              {/* Link Input & Copy Button */}
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  readOnly
                  value={generatedLink}
                  className="w-full px-3.5 py-2 bg-white border border-stone-200 rounded-xl text-xs font-mono text-stone-700 select-all"
                />
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="px-4 py-2 rounded-xl bg-stone-900 hover:bg-black text-white text-xs font-bold shrink-0 transition flex items-center gap-1.5 cursor-pointer shadow-xs"
                >
                  {isCopied ? <Check size={14} /> : <Copy size={14} />}
                  <span>{isCopied ? 'Copied!' : 'Copy Link'}</span>
                </button>
              </div>

              {/* Instant Social Channels */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={handleShareWhatsApp}
                  className="py-2.5 px-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                >
                  <span>WhatsApp</span>
                </button>

                <button
                  type="button"
                  onClick={handleShareTelegram}
                  className="py-2.5 px-3 rounded-xl bg-[#229ED9] hover:bg-[#1f8fc4] text-white text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                >
                  <span>Telegram</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowQrModal(true)}
                  className="py-2.5 px-3 rounded-xl bg-white border border-stone-200 hover:bg-stone-50 text-stone-800 text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <QrCode size={14} />
                  <span>QR Code</span>
                </button>
              </div>

              <div className="text-[11px] text-stone-500 text-center font-light pt-1">
                When your friend opens this link, they will see the 3D gift box pop open with celebratory sound and confetti, and can send you an interactive card right back!
              </div>

            </div>
          )}

        </div>
      </section>

      {/* EDITORIAL GUIDE & SEO ARTICLE FOR GOOGLE RANKING */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 pt-16 space-y-12">
        
        {/* Anti-AI Slop, High Value Editorial Section */}
        <div className="space-y-6">
          <div className="border-b border-stone-200 pb-4">
            <span className="text-xs font-bold text-amber-700 uppercase tracking-wider">
              Curated Friendship & Celebration Guide
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-black text-stone-950 mt-1">
              Why Daily Wishes & Encouragement Matter More Than Ever
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-stone-600 leading-relaxed">
            <div className="p-5 rounded-2xl bg-white border border-stone-200/80 space-y-2">
              <h3 className="text-sm font-serif font-bold text-stone-900">
                Wish Friends Instant Joy
              </h3>
              <p>
                A personalized surprise takes only moments to send, yet brightens someone&apos;s entire day. Spontaneous expressions of affection and celebration release dopamine and foster deep social bonding.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-stone-200/80 space-y-2">
              <h3 className="text-sm font-serif font-bold text-stone-900">
                Cheer People Up Across Miles
              </h3>
              <p>
                When a friend is feeling overwhelmed or facing an uphill battle, knowing someone is rooting for them makes all the difference. Our uplifting sunshine cards provide gentle comfort and warmth when they need it most.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-stone-200/80 space-y-2">
              <h3 className="text-sm font-serif font-bold text-stone-900">
                Energetic Birthday Blasts
              </h3>
              <p>
                Gone are the days of boring plain text messages. Our interactive 3D gift box unboxing pairs vibrant confetti explosions with celebratory brass horns for an unforgettable birthday fanfare right in their browser.
              </p>
            </div>
          </div>
        </div>

        {/* FREQUENTLY ASKED QUESTIONS */}
        <div className="space-y-4">
          <h3 className="text-xl font-serif font-bold text-stone-950">
            Frequently Asked Questions
          </h3>

          <div className="space-y-3">
            <div className="p-4 rounded-2xl bg-white border border-stone-200/80 space-y-1">
              <h4 className="text-xs font-bold text-stone-900">
                Is PreciousWishes really 100% free to send wishes?
              </h4>
              <p className="text-xs text-stone-600 leading-relaxed">
                Yes. PreciousWishes was founded to make thoughtful connection accessible to everyone worldwide. You can create and share unlimited wishes with zero subscriptions, paywalls, or hidden charges.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-stone-200/80 space-y-1">
              <h4 className="text-xs font-bold text-stone-900">
                Does the person receiving the wish need to download an app?
              </h4>
              <p className="text-xs text-stone-600 leading-relaxed">
                Not at all. The link opens seamlessly in any modern smartphone or desktop browser (Safari, Chrome, Firefox, Edge) with full 3D animations, music playback, and confetti effects.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-stone-200/80 space-y-1">
              <h4 className="text-xs font-bold text-stone-900">
                Can the receiver send a card back?
              </h4>
              <p className="text-xs text-stone-600 leading-relaxed">
                Yes! Every card features an instant reciprocal loop at the bottom. As soon as they finish viewing your wish, they can enter their name and send a personalized reciprocal greeting right back to you.
              </p>
            </div>
          </div>
        </div>

        {/* Compliant AdSense Banner */}
        <div className="pt-4">
          <AdSenseBanner slot="7890123456" />
        </div>

      </section>

      {/* PREVIEW MODAL */}
      {showPreviewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs">
          <div className="relative w-full max-w-2xl bg-white rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col">
            <div className="p-3 bg-stone-100 border-b border-stone-200 flex items-center justify-between">
              <span className="text-xs font-bold text-stone-800">
                Preview: How Your Friend Sees It
              </span>
              <button
                type="button"
                onClick={() => setShowPreviewModal(false)}
                className="p-1 rounded-lg hover:bg-stone-200 text-stone-600 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">
              <QuickWishUnwrapExperience
                wish={{
                  id: 'preview',
                  senderName: senderName.trim() || 'A Caring Friend',
                  recipientName: recipientName.trim(),
                  quickWishType: selectedType,
                  customMessage: customMessage || selectedConfig.defaultMessage,
                  templateId: selectedTemplate?.id,
                  templateTitle: selectedTemplate?.title,
                  templateBackgroundImage: selectedTemplate?.design?.backgroundImage || ''
                }}
              />
            </div>
          </div>
        </div>
      )}

      {/* FULL TEMPLATE PREVIEW MODAL */}
      {previewModalTemplate && (
        <TemplatePreviewModal
          template={previewModalTemplate}
          actionLabel="Select This Template"
          onClose={() => setPreviewModalTemplate(null)}
          onCustomize={(tpl) => {
            setSelectedTemplateId(tpl.id);
            setPreviewModalTemplate(null);
          }}
        />
      )}

      {/* POPULAR OCCASIONS DIRECTORY & INTERNAL LINKING */}
      <PopularWishesDirectory
        title="Need More Customization? Explore Card Presets & Studios"
        subtitle="Looking to upload custom photos, write longer letters, or pick custom soundscapes? Browse our full card categories:"
        limit={8}
      />

      {/* QR CODE MODAL */}
      {showQrModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl text-center space-y-4 animate-fadeIn">
            <div className="flex justify-between items-center">
              <h4 className="text-sm font-serif font-bold text-stone-900">
                Scan to Unwrap Wish
              </h4>
              <button
                type="button"
                onClick={() => setShowQrModal(false)}
                className="text-stone-400 hover:text-stone-700 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 flex justify-center">
              <img 
                src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(generatedLink)}`} 
                alt="QR Code to scan and unwrap greeting wish" 
                width={176}
                height={176}
                loading="lazy"
                decoding="async"
                className="w-44 h-44 rounded-xl"
              />
            </div>

            <p className="text-xs text-stone-500 font-light">
              Show this QR code to your friend to let them open the 3D gift box directly on their phone!
            </p>

            <button
              type="button"
              onClick={() => setShowQrModal(false)}
              className="w-full py-2.5 rounded-xl bg-stone-900 hover:bg-black text-white text-xs font-bold transition cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
