import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, X, Play, Sparkles, ArrowRight, Heart } from 'lucide-react';

export interface RewardedAdModalProps {
  isOpen: boolean;
  draftId: string;
  featureKey?: 'handwritten_card';
  onClose: () => void;
  onUnlocked: (draftId: string) => void;
}

type ModalPhase = 'intro' | 'init' | 'playing' | 'fallback' | 'completing' | 'error';

const DEFAULT_HILLTOP_VAST_URL =
  'https://smugtone.com/demoFazpd.GtN/vEZvG/UO/weWmx9/uAZoUMlfkZPyTkc/3/NGjRAz1_NCD/EmtcNZzXc/2bMFDLU/0iNAQU';
const MIN_WATCH_SECONDS = 10;
const FALLBACK_WAIT_MS = 5000;
const BLANK_VIDEO_SRC = '/blank-1s.mp4';

function getVastUrl(): string {
  const env = (import.meta as unknown as { env?: Record<string, string | undefined> }).env;
  return (env?.VITE_HILLTOP_VAST_URL || '').trim() || DEFAULT_HILLTOP_VAST_URL;
}

export default function RewardedAdModal({
  isOpen,
  draftId,
  featureKey = 'handwritten_card',
  onClose,
  onUnlocked,
}: RewardedAdModalProps) {
  const [phase, setPhase] = useState<ModalPhase>('intro');
  const [secondsLeft, setSecondsLeft] = useState<number>(MIN_WATCH_SECONDS);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string>('');

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const playerWrapperRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<any>(null);
  const fluidFnRef = useRef<any>(null);

  const activeNonceRef = useRef<string>('');
  const serverCreatedAtRef = useRef<number>(0);
  const phaseStartedAtRef = useRef<number>(0);
  const adPlayingRef = useRef<boolean>(false);
  const adEndedRef = useRef<boolean>(false);
  const completingRef = useRef<boolean>(false);
  const fallbackTimerRef = useRef<number | null>(null);
  const adPollTimerRef = useRef<number | null>(null);
  const mountedRef = useRef<boolean>(true);

  const clearTimers = () => {
    if (fallbackTimerRef.current !== null) {
      window.clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
    if (adPollTimerRef.current !== null) {
      window.clearInterval(adPollTimerRef.current);
      adPollTimerRef.current = null;
    }
  };

  const destroyPlayer = () => {
    clearTimers();
    try {
      if (playerRef.current && typeof playerRef.current.destroy === 'function') {
        playerRef.current.destroy();
      }
    } catch {
      // Ignore Fluid Player teardown errors
    }
    playerRef.current = null;
  };

  // Preload Fluid Player module & CSS when modal opens (never loaded on /weddings)
  useEffect(() => {
    mountedRef.current = true;
    if (isOpen && !fluidFnRef.current) {
      // @ts-expect-error fluid-player ships CSS without a .d.ts stub
      import('fluid-player/src/css/fluidplayer.css').catch(() => {});
      import('fluid-player')
        .then((mod) => {
          const fn = (mod as any).default || mod;
          if (typeof fn === 'function') fluidFnRef.current = fn;
        })
        .catch(() => {
          // Will fall back to Precious Weddings promo card
        });
    }
    return () => {
      mountedRef.current = false;
    };
  }, [isOpen]);

  // Reset modal state whenever opened or closed
  useEffect(() => {
    if (!isOpen) {
      destroyPlayer();
      setPhase('intro');
      activeNonceRef.current = '';
      serverCreatedAtRef.current = 0;
      phaseStartedAtRef.current = 0;
      adPlayingRef.current = false;
      adEndedRef.current = false;
      completingRef.current = false;
      setSecondsLeft(MIN_WATCH_SECONDS);
      setIsMuted(true);
      setErrorMsg('');
    }
    return () => {
      destroyPlayer();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  const triggerFallbackPromo = () => {
    if (!mountedRef.current || completingRef.current || adEndedRef.current) return;
    destroyPlayer();
    adPlayingRef.current = false;
    phaseStartedAtRef.current = Date.now();
    setSecondsLeft(MIN_WATCH_SECONDS);
    setPhase((prev) => (prev === 'completing' || prev === 'error' ? prev : 'fallback'));
  };

  const finalizeUnlock = async (nonceToUse?: string) => {
    const nonce = (nonceToUse || activeNonceRef.current).trim();
    if (!nonce || completingRef.current) return;
    completingRef.current = true;
    clearTimers();
    setPhase('completing');
    setErrorMsg('');

    try {
      // Guarantee at least 10s elapsed since reward session creation
      const refStart = serverCreatedAtRef.current || phaseStartedAtRef.current || Date.now();
      const elapsedMs = Date.now() - refStart;
      if (elapsedMs < MIN_WATCH_SECONDS * 1000) {
        await new Promise((r) => setTimeout(r, MIN_WATCH_SECONDS * 1000 - elapsedMs));
      }

      const attemptComplete = async (): Promise<Response> =>
        fetch('/api/rewards/complete', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ claimNonce: nonce }),
        });

      let res = await attemptComplete();
      if (res.status === 403) {
        const data = await res.json().catch(() => ({}));
        const waitSec = typeof data?.remainingSeconds === 'number' ? data.remainingSeconds : 2;
        await new Promise((r) => setTimeout(r, Math.min(waitSec, 12) * 1000 + 300));
        res = await attemptComplete();
      }

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.error || 'Could not verify reward completion. Please try again.');
      }

      destroyPlayer();
      onUnlocked(draftId);
      onClose();
    } catch (err: any) {
      completingRef.current = false;
      setErrorMsg(err?.message || 'Verification failed. Please try again.');
      setPhase('error');
    }
  };

  const detectAdPlaybackStarted = () => {
    const container = playerWrapperRef.current;
    if (!container) return false;
    const videos = Array.from(container.querySelectorAll('video')) as HTMLVideoElement[];
    for (const v of videos) {
      const src = v.currentSrc || v.src || '';
      const isBlank = src.includes('blank-1s.mp4');
      // Fluid Player swaps or overlays a real ad media URL (duration > 2s or non-blank src)
      if (!isBlank && v.readyState >= 2 && !v.paused && v.currentTime > 0) {
        return true;
      }
      if (!isBlank && v.duration && Number.isFinite(v.duration) && v.duration > 2 && !v.paused) {
        return true;
      }
    }
    return false;
  };

  const handleStart = async () => {
    destroyPlayer();
    setPhase('init');
    setErrorMsg('');
    completingRef.current = false;
    adEndedRef.current = false;
    adPlayingRef.current = false;
    setSecondsLeft(MIN_WATCH_SECONDS);

    // Start the strict 5-second fallback timer right when the user clicks "Watch Ad to Unlock"
    fallbackTimerRef.current = window.setTimeout(() => {
      if (!adPlayingRef.current && !adEndedRef.current && !completingRef.current) {
        triggerFallbackPromo();
      }
    }, FALLBACK_WAIT_MS);

    try {
      // 1. Initialize server reward session
      const res = await fetch('/api/rewards/init', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ draftId, featureKey }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        clearTimers();
        throw new Error(data?.error || 'Could not start sponsor clip. Please try again.');
      }

      if (data?.alreadyUnlocked) {
        clearTimers();
        onUnlocked(draftId);
        onClose();
        return;
      }

      const nonce = String(data?.claimNonce || '');
      if (!nonce) {
        clearTimers();
        throw new Error('Missing verification token from server.');
      }

      activeNonceRef.current = nonce;
      serverCreatedAtRef.current = Date.now();
      phaseStartedAtRef.current = Date.now();

      // 2. Ensure Fluid Player is ready
      let fluidPlayerFn = fluidFnRef.current;
      if (!fluidPlayerFn) {
        try {
          // @ts-expect-error fluid-player ships CSS without a .d.ts stub
          await import('fluid-player/src/css/fluidplayer.css');
          const mod = await import('fluid-player');
          fluidPlayerFn = (mod as any).default || mod;
          fluidFnRef.current = fluidPlayerFn;
        } catch {
          triggerFallbackPromo();
          return;
        }
      }

      const videoEl = videoRef.current;
      if (!videoEl || typeof fluidPlayerFn !== 'function') {
        triggerFallbackPromo();
        return;
      }

      // 3. Reveal video element and initialize Fluid Player directly in the click flow
      setPhase('playing');
      videoEl.muted = true;
      videoEl.playsInline = true;
      videoEl.preload = 'auto';

      const vastUrl = getVastUrl();
      const player = fluidPlayerFn(videoEl, {
        layoutControls: {
          autoPlay: true,
          mute: true,
          fillToContainer: true,
          playButtonShowing: false,
          playPauseAnimation: false,
          allowDownload: false,
          allowTheatre: false,
          playbackRateEnabled: false,
          keyboardControl: false,
          doubleclickFullscreen: false,
          controlBar: {
            autoHide: false,
            autoHideTimeout: 999999,
            animated: false,
          },
        },
        vastOptions: {
          adList: [
            {
              roll: 'preRoll',
              vastTag: vastUrl,
            },
          ],
          adClickable: true,
          allowVpaid: false,
          vastTimeout: 5000,
          maxAllowedVastTagRedirects: 5,
          vastAdvanced: {
            vastError: () => {
              triggerFallbackPromo();
            },
            noVastVideoCallback: () => {
              triggerFallbackPromo();
            },
            vastVideoEndedCallback: () => {
              if (!mountedRef.current) return;
              adEndedRef.current = true;
              clearTimers();
              const elapsedMs = Date.now() - (serverCreatedAtRef.current || Date.now());
              if (elapsedMs >= MIN_WATCH_SECONDS * 1000) {
                void finalizeUnlock(activeNonceRef.current);
              }
            },
          },
        },
      });

      playerRef.current = player;

      // Call play() directly inside the click handler flow to satisfy autoplay policies
      try {
        if (player && typeof player.play === 'function') {
          player.play();
        } else {
          void videoEl.play().catch(() => {});
        }
      } catch {
        // Ignore synchronous play errors; 5s fallback will handle it
      }

      // Poll to confirm an actual VAST ad video started playing within the 5-second window
      adPollTimerRef.current = window.setInterval(() => {
        if (detectAdPlaybackStarted()) {
          adPlayingRef.current = true;
          if (fallbackTimerRef.current !== null) {
            window.clearTimeout(fallbackTimerRef.current);
            fallbackTimerRef.current = null;
          }
          if (adPollTimerRef.current !== null) {
            window.clearInterval(adPollTimerRef.current);
            adPollTimerRef.current = null;
          }
        }
      }, 200);
    } catch (err: any) {
      clearTimers();
      setErrorMsg(err?.message || 'Could not start reward session. Please try again.');
      setPhase('error');
    }
  };

  // Live 10-to-0 countdown timer for both 'playing' and 'fallback' phases
  useEffect(() => {
    if (phase !== 'playing' && phase !== 'fallback') return;

    const timer = window.setInterval(() => {
      const elapsedSec = Math.floor((Date.now() - (phaseStartedAtRef.current || Date.now())) / 1000);
      const remaining = Math.max(0, MIN_WATCH_SECONDS - elapsedSec);
      setSecondsLeft(remaining);

      if (remaining === 0) {
        if (phase === 'fallback' || adEndedRef.current) {
          window.clearInterval(timer);
          void finalizeUnlock(activeNonceRef.current);
        }
      }
    }, 250);

    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    try {
      if (videoRef.current) videoRef.current.muted = nextMuted;
      if (playerRef.current && typeof playerRef.current.setVolume === 'function') {
        playerRef.current.setVolume(nextMuted ? 0 : 1);
      }
    } catch {
      // Ignore player mute toggle errors
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/75 backdrop-blur-sm animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reward-modal-title"
    >
      {/* Hide Fluid Player seek/progress/skip controls inside our rewarded modal */}
      <style>{`
        .pw-reward-player .fluid_controls_progress_container,
        .pw-reward-player .fluid_control_duration,
        .pw-reward-player .fluid_control_fullscreen,
        .pw-reward-player .fluid_control_theatre,
        .pw-reward-player .fluid_control_video_source,
        .pw-reward-player .fluid_control_playback_rate,
        .pw-reward-player .skip_button,
        .pw-reward-player .vast_skip_button {
          display: none !important;
          pointer-events: none !important;
        }
      `}</style>

      <div className="relative w-full max-w-lg rounded-3xl bg-[#FCF8EF] border border-[#C5A467]/60 shadow-2xl overflow-hidden text-stone-900">
        {/* Top antique gold hairline */}
        <div className="h-1 w-full bg-gradient-to-r from-[#8A6732] via-[#C5A467] to-[#8A6732]" />

        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-5 pb-3 border-b border-[#C5A467]/25">
          <div className="flex items-center gap-2">
            <Sparkles size={15} className="text-[#8A6732]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8A6732]">
              Free • Short Ad
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              destroyPlayer();
              onClose();
            }}
            aria-label="Close unlock dialog"
            className="p-1.5 rounded-full text-stone-500 hover:text-stone-900 hover:bg-stone-200/70 transition cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {phase === 'intro' && (
            <div className="text-center space-y-4 py-2">
              <h2
                id="reward-modal-title"
                className="font-serif text-2xl sm:text-3xl text-stone-900 leading-snug"
              >
                Unlock Handwritten Card
              </h2>
              <p className="text-sm text-stone-600 max-w-sm mx-auto leading-relaxed">
                Watch a short sponsor clip to unlock Handwritten Cards for free.
              </p>
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleStart}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-stone-900 hover:bg-stone-800 text-[#FCF8EF] text-xs font-bold uppercase tracking-wider shadow-lg transition cursor-pointer"
                >
                  <Play size={14} className="fill-current" />
                  <span>Watch Ad to Unlock</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="text-xs font-medium text-stone-500 hover:text-stone-800 px-3 py-2 cursor-pointer"
                >
                  Not now
                </button>
              </div>
              <p className="text-[11px] text-stone-400">
                Only once per card draft • Instant publish after the clip
              </p>
            </div>
          )}

          {phase === 'init' && (
            <div className="py-10 text-center space-y-3">
              <div className="w-8 h-8 mx-auto rounded-full border-2 border-[#C5A467] border-t-transparent animate-spin" />
              <p className="text-xs uppercase tracking-widest text-stone-500">
                Preparing sponsor clip…
              </p>
            </div>
          )}

          {/* Keep <video> always mounted with a real 1s silent MP4 so Fluid Player initializes directly inside the click handler */}
          <div className={phase === 'playing' ? 'space-y-3' : 'sr-only'} aria-hidden={phase !== 'playing'}>
            {phase === 'playing' && (
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-stone-700">
                  {secondsLeft > 0 ? `Unlocking in ${secondsLeft}s…` : 'Finishing clip…'}
                </span>
                <button
                  type="button"
                  onClick={handleToggleMute}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-stone-900 text-[#FCF8EF] text-[11px] font-semibold cursor-pointer hover:bg-stone-800 transition"
                  aria-label={isMuted ? 'Unmute sponsor video' : 'Mute sponsor video'}
                >
                  {isMuted ? <VolumeX size={13} /> : <Volume2 size={13} />}
                  <span>{isMuted ? 'Unmute' : 'Mute'}</span>
                </button>
              </div>
            )}

            <div
              ref={playerWrapperRef}
              className="pw-reward-player relative w-full aspect-video rounded-2xl overflow-hidden bg-stone-950 border border-[#C5A467]/40"
            >
              <video
                ref={videoRef}
                playsInline
                muted
                preload="auto"
                className="w-full h-full object-cover"
              >
                <source src={BLANK_VIDEO_SRC} type="video/mp4" />
              </video>
            </div>

            {phase === 'playing' && (
              <div className="w-full h-1.5 rounded-full bg-stone-200 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#8A6732] to-[#C5A467] transition-all duration-300"
                  style={{
                    width: `${Math.min(100, ((MIN_WATCH_SECONDS - secondsLeft) / MIN_WATCH_SECONDS) * 100)}%`,
                  }}
                />
              </div>
            )}
          </div>

          {phase === 'fallback' && (
            <div className="space-y-4">
              <div className="rounded-2xl bg-gradient-to-br from-stone-950 via-stone-900 to-[#2b2012] border border-[#C5A467]/50 p-6 text-center text-[#FCF8EF] space-y-4">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C5A467]/20 border border-[#C5A467]/40 text-[#F5E8C7] text-[10px] font-bold uppercase tracking-widest">
                  <Heart size={11} className="fill-current" />
                  <span>PreciousWeddings</span>
                </div>
                <p className="font-serif text-xl sm:text-2xl leading-snug text-white">
                  Planning a wedding? Preview 3D WhatsApp Wedding Invites free
                </p>
                <a
                  href="/weddings"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C5A467] hover:bg-[#d5b77c] text-stone-950 text-xs font-bold transition"
                >
                  <span>preciouswishes.com/weddings</span>
                  <ArrowRight size={13} />
                </a>
                <p className="text-[11px] text-[#F5E8C7]/75">
                  Handwritten Card unlocks automatically in {secondsLeft}s…
                </p>
              </div>
              <div className="w-full h-1.5 rounded-full bg-stone-200 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#8A6732] to-[#C5A467] transition-all duration-300"
                  style={{
                    width: `${Math.min(100, ((MIN_WATCH_SECONDS - secondsLeft) / MIN_WATCH_SECONDS) * 100)}%`,
                  }}
                />
              </div>
            </div>
          )}

          {phase === 'completing' && (
            <div className="py-10 text-center space-y-3">
              <div className="w-8 h-8 mx-auto rounded-full border-2 border-[#C5A467] border-t-transparent animate-spin" />
              <p className="text-xs uppercase tracking-widest text-stone-600">
                Verifying &amp; unlocking your card…
              </p>
            </div>
          )}

          {phase === 'error' && (
            <div className="py-4 text-center space-y-4">
              <p className="text-sm text-rose-700 font-medium">{errorMsg}</p>
              <button
                type="button"
                onClick={handleStart}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-stone-900 hover:bg-stone-800 text-[#FCF8EF] text-xs font-bold uppercase tracking-wider transition cursor-pointer"
              >
                <span>Try Again</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
