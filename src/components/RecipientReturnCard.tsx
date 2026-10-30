import React, { useState } from 'react';
import { Send, Copy, Check, MessageCircle, Heart, Gift, ArrowRight } from 'lucide-react';
import { db, doc, setDoc } from '../lib/firebase';
import { globalSynth } from '../utils/audioSynth';
import { CatHeartLogo } from './CatHeartLogo';
import { JackOLanternSvg } from './HalloweenAssets';

interface RecipientReturnCardProps {
  senderName?: string;
  defaultOccasion?: string;
}

const QUICK_RETURN_MESSAGES = [
  'Thank you so much! Your card brought the biggest smile to my face today! 💖',
  'Happy Halloween to you too! Wishing you endless treats, cozy nights, and spooky fun! 🎃',
  'So grateful for our friendship and your thoughtful wishes! Wishing you all the best! ✨',
  'A huge thank you for thinking of me! Hope you have an incredible celebration! 🎉'
];

export default function RecipientReturnCard({ senderName = 'Friend', defaultOccasion = 'general' }: RecipientReturnCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [recipientName, setRecipientName] = useState(senderName);
  const [mySenderName, setMySenderName] = useState('');
  const [returnMessage, setReturnMessage] = useState(QUICK_RETURN_MESSAGES[0]);
  const [selectedTheme, setSelectedTheme] = useState<'halloween' | 'birthday' | 'thankyou' | 'holiday'>(
    defaultOccasion === 'halloween' ? 'halloween' : 'thankyou'
  );
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedLink, setGeneratedLink] = useState('');
  const [isCopied, setIsCopied] = useState(false);

  const handleCreateReturnCard = async (e: React.FormEvent) => {
    e.preventDefault();
    const myName = mySenderName.trim() || 'A Grateful Friend';
    const forName = recipientName.trim() || senderName;

    setIsGenerating(true);
    const returnId = 'ret_' + Math.random().toString(36).substring(2, 9);

    const payload = {
      id: returnId,
      senderName: myName,
      recipientName: forName,
      customMessage: returnMessage,
      theme: selectedTheme === 'halloween' ? 'halloween' : 'christmas',
      occasion: selectedTheme,
      createdAt: new Date().toISOString()
    };

    try {
      await setDoc(doc(db, 'interactive_wishes', returnId), payload);
    } catch (e) {
      console.warn('Firestore fallback on return card:', e);
    }

    try {
      await fetch('/api/interactive-wishes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
    } catch (e) {
      console.warn('Backend fallback on return card:', e);
    }

    const path = selectedTheme === 'halloween' ? '/halloween-card' : '/wish';
    const link = `${window.location.origin}${path}?id=${returnId}&from=${encodeURIComponent(myName)}&msg=${encodeURIComponent(returnMessage)}`;
    setGeneratedLink(link);
    setIsGenerating(false);

    try {
      globalSynth.playMelody(selectedTheme === 'halloween' ? 'halloween' : 'christmas', 'celeste');
    } catch {}
  };

  const copyLink = () => {
    if (!generatedLink) return;
    navigator.clipboard.writeText(generatedLink).then(() => {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2500);
    });
  };

  const shareWhatsApp = () => {
    if (!generatedLink) return;
    const forName = recipientName.trim() || senderName;
    const text = encodeURIComponent(`Hi ${forName}! I sent you a greeting card back! Open your card here: ${generatedLink}`);
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
  };

  return (
    <div className="w-full max-w-xl mx-auto mt-8 border border-stone-200/80 bg-white/95 rounded-3xl p-6 shadow-md text-stone-900 font-sans">
      
      {!isOpen ? (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200/80 flex items-center justify-center text-amber-700 shrink-0">
              <Heart size={22} className="text-amber-600 animate-pulse" />
            </div>
            <div>
              <h4 className="text-sm font-serif font-bold text-stone-950">
                Send a Card Back to {senderName}
              </h4>
              <p className="text-xs text-stone-500 font-light">
                Send a personalized reciprocal wish in 10 seconds.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-stone-950 hover:bg-stone-850 text-white font-bold text-xs transition cursor-pointer shrink-0 shadow-sm flex items-center justify-center gap-1.5"
          >
            <span>Send a Card Back</span>
            <ArrowRight size={13} />
          </button>
        </div>
      ) : (
        <form onSubmit={handleCreateReturnCard} className="space-y-4 text-left animate-fadeIn">
          <div className="flex items-center justify-between border-b border-stone-100 pb-3">
            <div className="flex items-center gap-2">
              <CatHeartLogo size={22} />
              <h4 className="text-sm font-serif font-bold text-stone-950">
                Send a Greeting Back
              </h4>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="text-xs text-stone-400 hover:text-stone-700"
            >
              Close
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-[11px] font-bold text-stone-700 block mb-1">
                Your Name (Sender)
              </label>
              <input
                type="text"
                required
                value={mySenderName}
                onChange={(e) => setMySenderName(e.target.value)}
                placeholder="e.g. Maya"
                className="w-full px-3 py-2 text-xs bg-stone-50 border border-stone-200 rounded-xl text-stone-900 focus:outline-none focus:border-amber-500"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-stone-700 block mb-1">
                Recipient's Name
              </label>
              <input
                type="text"
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                placeholder={senderName}
                className="w-full px-3 py-2 text-xs bg-stone-50 border border-stone-200 rounded-xl text-stone-900 focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>

          {/* Theme selector */}
          <div>
            <label className="text-[11px] font-bold text-stone-700 block mb-1">
              Choose Card Theme
            </label>
            <div className="grid grid-cols-4 gap-2">
              {[
                { id: 'halloween', label: '🎃 Halloween' },
                { id: 'thankyou', label: '💖 Thank You' },
                { id: 'birthday', label: '🎂 Birthday' },
                { id: 'holiday', label: '🎄 Holiday' }
              ].map(t => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setSelectedTheme(t.id as any)}
                  className={`py-1.5 px-2 rounded-xl text-[11px] font-bold border transition ${
                    selectedTheme === t.id
                      ? 'bg-amber-100 border-amber-400 text-amber-950'
                      : 'bg-stone-50 border-stone-200 text-stone-600 hover:bg-stone-100'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* Preset responses */}
          <div>
            <label className="text-[11px] font-bold text-stone-700 block mb-1">
              Select or Customize Your Reply Message
            </label>
            <div className="space-y-1.5 mb-2">
              {QUICK_RETURN_MESSAGES.map((msg, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setReturnMessage(msg)}
                  className={`w-full text-left text-xs p-2 rounded-xl border transition ${
                    returnMessage === msg
                      ? 'bg-amber-50 border-amber-400 text-stone-900 font-medium'
                      : 'bg-stone-50/70 border-stone-150 text-stone-600 hover:bg-stone-50'
                  }`}
                >
                  "{msg}"
                </button>
              ))}
            </div>
            <textarea
              rows={2}
              value={returnMessage}
              onChange={(e) => setReturnMessage(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-stone-50 border border-stone-200 rounded-xl text-stone-900 focus:outline-none focus:border-amber-500"
              placeholder="Custom wish message..."
            />
          </div>

          <button
            type="submit"
            disabled={isGenerating || !mySenderName.trim()}
            className="w-full py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold text-xs transition cursor-pointer flex items-center justify-center gap-1.5 disabled:opacity-50"
          >
            {isGenerating ? <span>Generating Your Card...</span> : <span>Send Card Back &rarr;</span>}
          </button>

          {generatedLink && (
            <div className="p-3.5 rounded-2xl bg-amber-50/80 border border-amber-300 text-xs space-y-2 mt-3 animate-fadeIn">
              <span className="font-bold text-amber-950 flex items-center gap-1">
                <Check size={14} className="text-emerald-600" />
                <span>Your Card is Ready to Share!</span>
              </span>
              <div className="flex gap-2">
                <input
                  type="text"
                  readOnly
                  value={generatedLink}
                  className="w-full px-2 py-1.5 bg-white border border-stone-300 rounded-lg text-xs font-mono"
                />
                <button
                  type="button"
                  onClick={copyLink}
                  className="px-3 py-1.5 bg-stone-900 text-white font-bold rounded-lg text-xs shrink-0"
                >
                  {isCopied ? 'Copied!' : 'Copy'}
                </button>
                <button
                  type="button"
                  onClick={shareWhatsApp}
                  className="px-3 py-1.5 bg-[#25D366] text-white font-bold rounded-lg text-xs shrink-0"
                >
                  WhatsApp
                </button>
              </div>
            </div>
          )}
        </form>
      )}

    </div>
  );
}
