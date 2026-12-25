import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';

export default function CookieConsentBanner() {
  const [visible, setVisible] = useState<boolean>(false);

  useEffect(() => {
    try {
      const consent = localStorage.getItem('preciouswishes_cookie_consent');
      if (!consent) {
        let shown = false;
        const revealAfterHero = () => {
          if (shown) return;
          if (window.scrollY > 360) {
            shown = true;
            setVisible(true);
            window.removeEventListener('scroll', revealAfterHero);
          }
        };
        window.addEventListener('scroll', revealAfterHero, { passive: true });
        return () => {
          window.removeEventListener('scroll', revealAfterHero);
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
      className="fixed bottom-0 inset-x-0 z-50 px-3 pb-3 pointer-events-none"
    >
      <div className="pointer-events-auto mx-auto max-w-4xl bg-stone-900/95 backdrop-blur-md text-white border border-stone-700/80 rounded-2xl px-3.5 py-2.5 shadow-2xl flex items-center justify-between gap-3">
        <p className="text-[11px] text-stone-200 font-light leading-snug line-clamp-2 sm:line-clamp-1">
          Shared card data is stored solely to serve your private unlisted share link (<code className="font-mono text-[10px]">noindex</code>), is never sold, and is never publicly indexed. Optional ad scripts apply only on Handwritten Cards.{' '}
          <Link
            to="/privacy-policy"
            className="text-amber-300 hover:text-amber-200 underline font-medium whitespace-nowrap"
          >
            Privacy Policy
          </Link>
        </p>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={handleAccept}
            className="min-h-[36px] px-3.5 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 text-[11px] font-bold transition shadow-sm cursor-pointer active:scale-95 whitespace-nowrap"
          >
            Got it
          </button>
          <button
            type="button"
            onClick={handleDismiss}
            aria-label="Dismiss cookie notice"
            className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center text-stone-400 hover:text-white rounded-xl transition cursor-pointer"
          >
            <X size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}
