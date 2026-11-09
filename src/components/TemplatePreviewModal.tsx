import React, { useEffect, useState } from 'react';
import { QuickTemplate } from '../constants';
import { CardTemplatePreview } from './CardTemplatePreview';
import { X, ArrowRight, Volume2, VolumeX, Sparkles } from 'lucide-react';
import { globalSynth } from '../utils/audioSynth';

export interface TemplatePreviewModalProps {
  template: QuickTemplate | null;
  onClose: () => void;
  onCustomize?: (template: QuickTemplate) => void;
}

export const TemplatePreviewModal: React.FC<TemplatePreviewModalProps> = ({
  template,
  onClose,
  onCustomize,
}) => {
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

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

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Preview of ${template.title}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-3 sm:p-5 backdrop-blur-xs animate-fadeIn select-none"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-lg rounded-3xl bg-white border border-stone-200/90 p-5 sm:p-6 shadow-2xl space-y-4 max-h-[94vh] flex flex-col animate-scaleUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex justify-between items-center border-b border-stone-100 pb-3">
          <div className="space-y-0.5 pr-3">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono font-bold text-amber-800 uppercase tracking-wider bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200/60">
                {template.tag || template.occasion}
              </span>
              <span className="text-[11px] text-stone-400 capitalize hidden sm:inline">
                • {template.occasion}
              </span>
            </div>
            <h3 className="text-base sm:text-lg font-bold font-serif text-stone-900 leading-snug line-clamp-1">
              {template.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={handleClose}
            className="w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-500 hover:text-stone-900 flex items-center justify-center transition cursor-pointer shrink-0"
            aria-label="Close Preview"
          >
            <X size={16} />
          </button>
        </div>

        {/* Modal Body: Full Fidelity Greeting Card Preview */}
        <div className="w-full flex-1 min-h-0 flex items-center justify-center overflow-hidden rounded-2xl bg-stone-50 border border-stone-200/80 p-2 sm:p-3">
          <div className="w-full max-w-[340px] sm:max-w-[380px] max-h-[500px] flex items-center justify-center">
            <CardTemplatePreview
              title={template.title}
              design={template.design}
              fullPreview={true}
              showHoverOverlay={false}
              className="shadow-xl"
            />
          </div>
        </div>

        {/* Modal Footer Controls */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2 border-t border-stone-100">
          {/* Music Soundtrack Preview Button */}
          {hasMusic ? (
            <button
              type="button"
              onClick={toggleMusicPreview}
              className={`px-3 py-2 rounded-xl text-xs font-semibold transition flex items-center justify-center gap-1.5 cursor-pointer border ${
                isPlayingAudio
                  ? 'bg-amber-100/80 text-amber-900 border-amber-300 shadow-2xs'
                  : 'bg-stone-50 hover:bg-stone-100 text-stone-700 border-stone-200'
              }`}
              title="Preview procedural synthesized soundtrack"
            >
              {isPlayingAudio ? (
                <>
                  <VolumeX size={14} className="text-amber-700 animate-pulse" />
                  <span>Pause Music</span>
                </>
              ) : (
                <>
                  <Volume2 size={14} className="text-stone-600" />
                  <span>Listen to Music ({template.design.musicInstrument || 'Chime'})</span>
                </>
              )}
            </button>
          ) : (
            <div className="hidden sm:block text-[11px] text-stone-400 italic">
              Handcrafted stationery
            </div>
          )}

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleClose}
              className="flex-1 sm:flex-initial px-4 py-2.5 rounded-xl text-xs font-bold text-stone-600 hover:bg-stone-100 transition cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={handleCustomize}
              className="flex-1 sm:flex-initial px-6 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 text-xs font-bold cursor-pointer shadow-sm active:scale-98 transition flex items-center justify-center gap-1.5"
            >
              <Sparkles size={13} className="text-stone-950" />
              <span>Customize Card</span>
              <ArrowRight size={13} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TemplatePreviewModal;
