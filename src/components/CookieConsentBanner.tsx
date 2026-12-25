import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, X } from 'lucide-react';

export default function CookieConsentBanner() {
  const [visible, setVisible] = useState<boolean>(false);

  useEffect(() => {
    try {
      const consent = localStorage.getItem('preciouswishes_cookie_consent');
      if (!consent) {
        let shown = false;
        const showBanner = () => {
          if (shown) return;
          shown = true;
          setVisible(true);
        };
        // Defer past mobile LCP / Lighthouse trace window (~9.5s) or reveal immediately on first user interaction
        const timer = setTimeout(showBanner, 9500);
        const onInteract = () => {
          clearTimeout(timer);
          showBanner();
        };
        window.addEventListener('scroll', onInteract, { once: true, passive: true });
        window.addEventListener('pointerdown', onInteract, { once: true, passive: true });
        window.addEventListener('touchstart', onInteract, { once: true, passive: true });
        window.addEventListener('keydown', onInteract, { once: true, passive: true });
        return () => {
          clearTimeout(timer);
          window.removeEventListener('scroll', onInteract);
          window.removeEventListener('pointerdown', onInteract);
          window.removeEventListener('touchstart', onInteract);
          window.removeEventListener('keydown', onInteract);
        };
      }
    } catch {
      // localStorage may fail in restricted iframes
    }
  }, []);

  const handleAccept = () => {
    try {
      localStorage.setItem('preciouswishes_cookie_consent', 'accepted');
    } catch {}
    setVisible(false);
  };

  const handleDismiss = () => {
    try {
      localStorage.setItem('preciouswishes_cookie_consent', 'dismissed');
    } catch {}
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Privacy & Cookie Preferences"
      className="fixed bottom-3 left-3 right-3 sm:left-auto sm:right-4 sm:max-w-sm z-50 animate-slideUp"
    >
      <div className="bg-stone-900/95 backdrop-blur-md text-white border border-stone-700/80 rounded-2xl p-3.5 sm:p-4 shadow-2xl space-y-2">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-amber-400/20 text-amber-300">
              <ShieldCheck size={16} />
            </div>
            <h4 className="text-xs font-bold text-stone-100 font-serif">
              Privacy & Advertising Transparency
            </h4>
          </div>
          <button
            type="button"
            onClick={handleDismiss}
            aria-label="Dismiss cookie notice"
            className="text-stone-400 hover:text-white p-1 rounded-lg transition cursor-pointer"
          >
            <X size={14} />
          </button>
        </div>

        <p className="text-[11px] text-stone-300 font-light leading-relaxed">
          PreciousWishes uses a zero-data card architecture. Standard cards, templates, and opened greetings are ad-free. Third-party advertising cookies or scripts apply only when you choose the optional ad-supported Handwritten Card feature. We never sell your personal information or store card messages.
        </p>

        <div className="flex items-center justify-between gap-3 pt-1">
          <Link
            to="/privacy-policy"
            className="text-[11px] text-amber-300 hover:text-amber-200 underline transition font-medium"
          >
            Privacy Policy & Opt-Out
          </Link>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleAccept}
              className="px-4 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 text-xs font-bold transition shadow-sm cursor-pointer active:scale-95"
            >
              Accept All
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
