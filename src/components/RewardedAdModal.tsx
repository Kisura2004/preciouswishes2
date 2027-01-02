import React, { useEffect, useState } from 'react';

export interface RewardedAdModalProps {
  isOpen: boolean;
  draftId: string;
  featureKey?: 'doodles' | 'handwritten_card';
  onClose: () => void;
  onUnlocked: (draftId: string) => void;
}

export default function RewardedAdModal({
  isOpen,
  draftId,
  featureKey = 'doodles',
  onClose,
  onUnlocked,
}: RewardedAdModalProps) {
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (!isOpen) {
      setSubmitting(false);
      setErrorMsg('');
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !submitting) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [isOpen, submitting, onClose]);

  const handleConfirm = async () => {
    if (submitting) return;
    setSubmitting(true);
    setErrorMsg('');

    try {
      const initRes = await fetch('/api/rewards/init', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ draftId, featureKey }),
      });
      const initData = await initRes.json().catch(() => ({}));
      if (!initRes.ok) {
        throw new Error(initData?.error || 'Could not unlock your doodle. Please try again.');
      }

      if (!initData?.alreadyUnlocked) {
        const claimNonce = String(initData?.claimNonce || '');
        if (!claimNonce) {
          throw new Error('Missing verification token from server.');
        }

        const completeRes = await fetch('/api/rewards/complete', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ claimNonce }),
        });
        const completeData = await completeRes.json().catch(() => ({}));
        if (!completeRes.ok) {
          throw new Error(completeData?.error || 'Could not finish unlocking your doodle. Please try again.');
        }
      }

      onUnlocked(draftId);
      onClose();
    } catch (err: any) {
      setErrorMsg(err?.message || 'Could not unlock your doodle. Please try again.');
      setSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/75 backdrop-blur-sm animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="doodle-confirm-title"
    >
      <div className="relative w-full max-w-md rounded-3xl bg-[#FCF8EF] border border-[#C5A467]/60 shadow-2xl overflow-hidden text-stone-900">
        <div className="h-1 w-full bg-gradient-to-r from-[#8A6732] via-[#C5A467] to-[#8A6732]" />

        <div className="flex items-center justify-between px-6 pt-5 pb-3 border-b border-[#C5A467]/25">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8A6732]">
            Free Share Link
          </span>
          {!submitting && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close confirmation dialog"
              className="px-2.5 py-1 rounded-full text-xs font-medium text-stone-500 hover:text-stone-900 hover:bg-stone-200/70 transition cursor-pointer"
            >
              Close
            </button>
          )}
        </div>

        <div className="p-6 text-center space-y-4">
          <h2
            id="doodle-confirm-title"
            className="font-serif text-2xl text-stone-900 leading-snug"
          >
            Ready to share your doodle?
          </h2>
          <p className="text-sm text-stone-600 max-w-sm mx-auto leading-relaxed">
            Confirm below to unlock your private share link. No ads and no sign-up required.
          </p>

          {errorMsg && (
            <p className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3.5 py-2.5">
              {errorMsg}
            </p>
          )}

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleConfirm}
              disabled={submitting}
              className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3 rounded-full bg-stone-900 hover:bg-stone-800 text-[#FCF8EF] text-xs font-bold uppercase tracking-wider shadow-sm transition cursor-pointer disabled:opacity-50"
            >
              {submitting ? 'Unlocking...' : 'Confirm and Create Link'}
            </button>
            {!submitting && (
              <button
                type="button"
                onClick={onClose}
                className="text-xs font-medium text-stone-500 hover:text-stone-800 px-3 py-2 cursor-pointer"
              >
                Cancel
              </button>
            )}
          </div>
          <p className="text-[11px] text-stone-500">
            Your doodle stays saved right here until you share it.
          </p>
        </div>
      </div>
    </div>
  );
}
