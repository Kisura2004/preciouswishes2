import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { QuickTemplate } from '../data/templatesCatalog';
import { CardTemplatePreview } from './CardTemplatePreview';
import { X, ArrowRight, Volume2, VolumeX } from 'lucide-react';
import { globalSynth } from '../utils/audioSynth';

export interface TemplatePreviewModalProps {
  template: QuickTemplate | null;
  onClose: () => void;
  onCustomize?: (template: QuickTemplate) => void;
  actionLabel?: string;
}

export const TemplatePreviewModal: React.FC<TemplatePreviewModalProps> = ({
  template,
  onClose,
  onCustomize,
  actionLabel = 'Customize Card',
}) => {
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const [cardDims, setCardDims] = useState<{ width: number; height: number }>({
    width: 300,
    height: 420,
  });

  useEffect(() => {
    if (!template) return;
    const stageEl = stageRef.current;
    if (!stageEl) return;

    const applyStageDimensions = (cw: number, ch: number) => {
      if (cw <= 0 || ch <= 0) return;
      const availW = Math.max(160, cw - 16);
      const availH = Math.max(224, ch - 16);
      // Fit canonical 5:7 Portrait ratio cleanly inside modal stage without top cutoff or distortion
      const fitW = Math.floor(Math.min(availW, (availH * 5) / 7, 360));
      const fitH = Math.round((fitW * 7) / 5);
      setCardDims((prev) =>
        prev.width === fitW && prev.height === fitH ? prev : { width: fitW, height: fitH }
      );
    };

    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver((entries) => {
        const entry = entries[0];
        if (entry) {
          applyStageDimensions(entry.contentRect.width, entry.contentRect.height);
        }
      });
      ro.observe(stageEl);
      return () => ro.disconnect();
    }

    const rafId = window.requestAnimationFrame(() => {
      applyStageDimensions(stageEl.clientWidth, stageEl.clientHeight);
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [template]);

  // Close on Escape key & manage body scroll lock
  useEffect(() => {
    if (!template) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
      globalSynth.stop();
      setIsPlayingAudio(false);
    };
  }, [template, onClose]);

  // Handle music preview toggle
  const toggleMusicPreview = () => {
    if (!template?.design?.musicTrack) return;

    if (isPlayingAudio) {
      globalSynth.stop();
      setIsPlayingAudio(false);
    } else {
      const track = template.design.musicTrack;
      const instrument = template.design.musicInstrument || 'chime';
      globalSynth.playMelody(track, instrument as any);
      setIsPlayingAudio(true);
    }
  };

  if (!template) return null;

  const handleCustomize = () => {
    globalSynth.stop();
    setIsPlayingAudio(false);
    if (onCustomize) {
      onCustomize(template);
    }
  };

  const handleClose = () => {
    globalSynth.stop();
    setIsPlayingAudio(false);
    onClose();
  };

  const hasMusic = Boolean(template.design?.musicTrack && template.design.musicTrack !== 'none');

  const modalMarkup = (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Preview of ${template.title}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-2.5 sm:p-4 md:p-6 backdrop-blur-xs animate-fadeIn select-none overflow-y-auto"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl sm:rounded-3xl bg-white border border-stone-200/90 p-3.5 sm:p-5 md:p-6 shadow-2xl space-y-3 sm:space-y-4 max-h-[92dvh] sm:max-h-[90vh] flex flex-col animate-scaleUp my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex justify-between items-center border-b border-stone-100 pb-2.5 sm:pb-3 shrink-0">
          <div className="space-y-0.5 pr-2 sm:pr-3 min-w-0">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <span className="text-[9px] sm:text-[10px] font-mono font-bold text-amber-800 uppercase tracking-wider bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200/60 shrink-0">
                {template.id === 'newyear-2027-letterpress' ||
                template.id === 'newyear-2027-coupe' ||
                template.occasion === 'new-year'
                  ? 'New Year 2027'
                  : (template.tag || template.occasion)}
              </span>
              <span className="text-[10px] sm:text-[11px] text-stone-400 capitalize truncate">
                • {template.occasion === 'new-year' ? 'New Year' : template.occasion}
              </span>
            </div>
            <h3 className="text-sm sm:text-base md:text-lg font-bold font-serif text-stone-900 leading-snug truncate">
              {template.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={handleClose}
            className="w-9 h-9 sm:w-8 sm:h-8 rounded-full bg-stone-100 hover:bg-stone-200 active:scale-95 text-stone-500 hover:text-stone-900 flex items-center justify-center transition cursor-pointer shrink-0"
            aria-label="Close Preview"
          >
            <X size={16} />
          </button>
        </div>

        {/* Modal Body: Full Fidelity Portrait Card Preview (Unclipped & Undistorted) */}
        <div
          ref={stageRef}
          className="w-full flex-1 min-h-[220px] flex items-center justify-center overflow-hidden rounded-xl sm:rounded-2xl bg-stone-50/90 border border-stone-200/80 p-2 sm:p-3"
        >
          <div
            style={{
              width: `${cardDims.width}px`,
              height: `${cardDims.height}px`,
            }}
            className="shrink-0 flex items-center justify-center"
          >
            <CardTemplatePreview
              title={template.title}
              templateId={template.id}
              headline={template.headline}
              message={template.defaultMessage}
              image={template.image}
              design={template.design}
              aspectRatio="h-full w-full"
              fullPreview={true}
              fullResolution={true}
              showHoverOverlay={false}
              className="shadow-xl"
            />
          </div>
        </div>

        {/* Modal Footer Controls */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 sm:gap-3 pt-2 border-t border-stone-100 shrink-0">
          {/* Music Soundtrack Preview Button */}
          {hasMusic ? (
            <button
              type="button"
              onClick={toggleMusicPreview}
              className={`px-3 py-2 sm:py-2.5 min-h-[40px] rounded-xl text-xs font-semibold transition flex items-center justify-center gap-1.5 cursor-pointer border active:scale-98 ${
                isPlayingAudio
                  ? 'bg-amber-100/90 text-amber-950 border-amber-300 shadow-2xs font-bold'
                  : 'bg-stone-50 hover:bg-stone-100 text-stone-700 border-stone-200'
              }`}
              title="Listen to preview"
            >
              {isPlayingAudio ? (
                <>
                  <VolumeX size={14} className="text-amber-700 animate-pulse shrink-0" />
                  <span className="truncate">Pause Music</span>
                </>
              ) : (
                <>
                  <Volume2 size={14} className="text-stone-600 shrink-0" />
                  <span className="truncate">Play Music</span>
                </>
              )}
            </button>
          ) : (
            <div className="hidden sm:block" />
          )}

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleClose}
              className="flex-1 sm:flex-initial px-4 py-2 sm:py-2.5 min-h-[40px] rounded-xl text-xs font-bold text-stone-600 hover:bg-stone-100 active:scale-98 transition cursor-pointer flex items-center justify-center"
            >
              Close
            </button>
            <button
              type="button"
              onClick={handleCustomize}
              className="flex-1 sm:flex-initial px-5 sm:px-6 py-2 sm:py-2.5 min-h-[40px] rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 text-xs font-bold cursor-pointer shadow-xs active:scale-98 transition flex items-center justify-center gap-1.5"
            >
              <span>{actionLabel}</span>
              <ArrowRight size={13} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(modalMarkup, document.body) : modalMarkup;
};

export default TemplatePreviewModal;
