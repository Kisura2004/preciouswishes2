import React, { useEffect, useRef, useState } from 'react';

export interface RewardedAdModalProps {
  isOpen: boolean;
  draftId: string;
  featureKey?: 'handwritten_card';
  onClose: () => void;
  onUnlocked: (draftId: string) => void;
}

type ModalPhase =
  | 'intro'
  | 'init'
  | 'playing'
  | 'direct'
  | 'direct_countdown'
  | 'completing'
  | 'error';

const DEFAULT_HILLTOP_VAST_URL =
  'https://smugtone.com/demoFazpd.GtN/vEZvG/UO/weWmx9/uAZoUMlfkZPyTkc/3/NGjRAz1_NCD/EmtcNZzXc/2bMFDLU/0iNAQU';
const DEFAULT_HILLTOP_DIRECT_LINK_URL = 'https://joint-line.com/mOJwL6';
const MIN_WATCH_SECONDS = 10;
const VAST_WATCHDOG_MS = 6000;
const BLANK_VIDEO_SRC = '/blank-1s.mp4';

function getEnv(key: string): string {
  const env = (import.meta as unknown as { env?: Record<string, string | undefined> }).env;
  return (env?.[key] || '').trim();
}

function getVastUrl(): string {
  return getEnv('VITE_HILLTOP_VAST_URL') || DEFAULT_HILLTOP_VAST_URL;
}

function getDirectLinkUrl(): string {
  return getEnv('VITE_HILLTOP_DIRECT_LINK_URL') || DEFAULT_HILLTOP_DIRECT_LINK_URL;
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

  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoElRef = useRef<HTMLVideoElement | null>(null);
  const playerRef = useRef<any>(null);

  const activeNonceRef = useRef<string>('');
  const serverCreatedAtRef = useRef<number>(0);
  const countdownStartedAtRef = useRef<number>(0);
  const adPlayingRef = useRef<boolean>(false);
  const adEndedRef = useRef<boolean>(false);
  const completingRef = useRef<boolean>(false);
  const watchdogTimerRef = useRef<number | null>(null);
  const adPollTimerRef = useRef<number | null>(null);
  const mountedRef = useRef<boolean>(true);

  const clearTimers = () => {
    if (watchdogTimerRef.current !== null) {
      window.clearTimeout(watchdogTimerRef.current);
      watchdogTimerRef.current = null;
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
    videoElRef.current = null;
    if (containerRef.current) {
      containerRef.current.innerHTML = '';
    }
  };

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      destroyPlayer();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Reset modal state whenever opened or closed
  useEffect(() => {
    if (!isOpen) {
      destroyPlayer();
      setPhase('intro');
      activeNonceRef.current = '';
      serverCreatedAtRef.current = 0;
      countdownStartedAtRef.current = 0;
      adPlayingRef.current = false;
      adEndedRef.current = false;
      completingRef.current = false;
      setSecondsLeft(MIN_WATCH_SECONDS);
      setIsMuted(true);
      setErrorMsg('');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  const switchToDirectFallback = () => {
    if (!mountedRef.current || completingRef.current || adEndedRef.current) return;
    destroyPlayer();
    adPlayingRef.current = false;
    setSecondsLeft(MIN_WATCH_SECONDS);
    setPhase((prev) => (prev === 'completing' || prev === 'error' || prev === 'direct_countdown' ? prev : 'direct'));
  };

  const finalizeUnlock = async (nonceToUse?: string) => {
    const nonce = (nonceToUse || activeNonceRef.current).trim();
    if (!nonce || completingRef.current) return;
    completingRef.current = true;
    clearTimers();
    setPhase('completing');
    setErrorMsg('');

    try {
      // Ensure at least 10s elapsed since session creation
      const refStart = serverCreatedAtRef.current || countdownStartedAtRef.current || Date.now();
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
    const container = containerRef.current;
    if (!container) return false;
    const videos = Array.from(container.querySelectorAll('video')) as HTMLVideoElement[];
    for (const v of videos) {
      const src = v.currentSrc || v.src || '';
      const isBlank = src.includes('blank-1s.mp4');
      if (!isBlank && v.readyState >= 2 && !v.paused && v.currentTime > 0) {
        return true;
      }
      if (!isBlank && v.duration && Number.isFinite(v.duration) && v.duration > 2 && !v.paused) {
        return true;
      }
    }
    return false;
  };

  // Dynamically create <video> and mount Fluid Player inside React useEffect
  useEffect(() => {
    if (phase !== 'playing') return;
    let cancelled = false;

    const mountFluidPlayer = async () => {
      const container = containerRef.current;
      if (!container || cancelled) return;

      container.innerHTML = '';
      const video = document.createElement('video');
      video.muted = true;
      video.playsInline = true;
      video.preload = 'auto';
      video.style.width = '100%';
      video.style.height = '100%';
      video.style.display = 'block';
      video.setAttribute('playsinline', '');
      video.setAttribute('muted', '');

      const source = document.createElement('source');
      source.src = BLANK_VIDEO_SRC;
      source.type = 'video/mp4';
      video.appendChild(source);

      container.appendChild(video);
      videoElRef.current = video;

      try {
        // @ts-expect-error fluid-player ships CSS without a .d.ts stub
        await import('fluid-player/src/css/fluidplayer.css');
        const mod = await import('fluid-player');
        const fluidPlayer = (mod as any).default || mod;
        if (cancelled || typeof fluidPlayer !== 'function') {
          if (!cancelled) switchToDirectFallback();
          return;
        }

        const vastUrl = getVastUrl();
        const player = fluidPlayer(video, {
          layoutControls: {
            fillToContainer: true,
            autoPlay: true,
            mute: true,
            playButtonShowing: true,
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
            vastTimeout: 6000,
            maxAllowedVastTagRedirects: 5,
            vastAdvanced: {
              vastError: () => {
                if (!cancelled) switchToDirectFallback();
              },
              noVastVideoCallback: () => {
                if (!cancelled) switchToDirectFallback();
              },
              vastVideoEndedCallback: () => {
                if (cancelled || !mountedRef.current) return;
                adEndedRef.current = true;
                clearTimers();
                void finalizeUnlock(activeNonceRef.current);
              },
            },
          },
        });

        playerRef.current = player;

        try {
          if (player && typeof player.play === 'function') {
            player.play();
          } else {
            void video.play().catch(() => {});
          }
        } catch {
          // Watchdog timer handles playback failure
        }

        adPollTimerRef.current = window.setInterval(() => {
          if (detectAdPlaybackStarted()) {
            adPlayingRef.current = true;
            if (watchdogTimerRef.current !== null) {
              window.clearTimeout(watchdogTimerRef.current);
              watchdogTimerRef.current = null;
            }
            if (adPollTimerRef.current !== null) {
              window.clearInterval(adPollTimerRef.current);
              adPollTimerRef.current = null;
            }
          }
        }, 200);
      } catch {
        if (!cancelled) switchToDirectFallback();
      }
    };

    void mountFluidPlayer();

    return () => {
      cancelled = true;
      destroyPlayer();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  const handleStart = async () => {
    destroyPlayer();
    setPhase('init');
    setErrorMsg('');
    completingRef.current = false;
    adEndedRef.current = false;
    adPlayingRef.current = false;
    setSecondsLeft(MIN_WATCH_SECONDS);

    // Start the strict 6-second watchdog timer right when the user clicks "Watch Ad to Unlock"
    watchdogTimerRef.current = window.setTimeout(() => {
      if (!adPlayingRef.current && !adEndedRef.current && !completingRef.current) {
        switchToDirectFallback();
      }
    }, VAST_WATCHDOG_MS);

    try {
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
      countdownStartedAtRef.current = Date.now();

      setPhase('playing');
    } catch (err: any) {
      clearTimers();
      setErrorMsg(err?.message || 'Could not start reward session. Please try again.');
      setPhase('error');
    }
  };

  const handleOpenDirectSponsor = () => {
    const directUrl = getDirectLinkUrl();
    try {
      window.open(directUrl, '_blank', 'noopener,noreferrer');
    } catch {
      // Even if popup blocked, proceed with countdown so user is never stuck
    }
    countdownStartedAtRef.current = Date.now();
    setSecondsLeft(MIN_WATCH_SECONDS);
    setPhase('direct_countdown');
  };

  // Visible 10-second countdown for Direct Link unlock flow
  useEffect(() => {
    if (phase !== 'direct_countdown') return;

    const timer = window.setInterval(() => {
      const elapsedSec = Math.floor((Date.now() - (countdownStartedAtRef.current || Date.now())) / 1000);
      const remaining = Math.max(0, MIN_WATCH_SECONDS - elapsedSec);
      setSecondsLeft(remaining);

      if (remaining === 0) {
        window.clearInterval(timer);
        void finalizeUnlock(activeNonceRef.current);
      }
    }, 250);

    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    try {
      if (videoElRef.current) videoElRef.current.muted = nextMuted;
      if (playerRef.current && typeof playerRef.current.setVolume === 'function') {
        playerRef.current.setVolume(nextMuted ? 0 : 1);
      }
    } catch {
      // Ignore mute errors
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
        <div className="h-1 w-full bg-gradient-to-r from-[#8A6732] via-[#C5A467] to-[#8A6732]" />

        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-5 pb-3 border-b border-[#C5A467]/25">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8A6732]">
            Free • Short Ad
          </span>
          <button
            type="button"
            onClick={() => {
              destroyPlayer();
              onClose();
            }}
            aria-label="Close unlock dialog"
            className="px-2.5 py-1 rounded-full text-xs font-medium text-stone-500 hover:text-stone-900 hover:bg-stone-200/70 transition cursor-pointer"
          >
            Close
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
                  className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-stone-900 hover:bg-stone-800 text-[#FCF8EF] text-xs font-bold uppercase tracking-wider shadow-lg transition cursor-pointer"
                >
                  Watch Ad to Unlock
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
                Loading sponsor clip…
              </p>
            </div>
          )}

          {phase === 'playing' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-stone-700">Sponsor Clip</span>
                <button
                  type="button"
                  onClick={handleToggleMute}
                  className="px-3 py-1 rounded-full bg-stone-900 text-[#FCF8EF] text-[11px] font-semibold cursor-pointer hover:bg-stone-800 transition"
                >
                  {isMuted ? 'Unmute' : 'Mute'}
                </button>
              </div>

              <div
                ref={containerRef}
                className="pw-reward-player w-full aspect-video rounded-2xl overflow-hidden bg-stone-950 border border-[#C5A467]/40"
              />
            </div>
          )}

          {phase === 'direct' && (
            <div className="text-center space-y-4 py-2">
              <h2
                id="reward-modal-title"
                className="font-serif text-2xl text-stone-900 leading-snug"
              >
                Sponsor Unlock
              </h2>
              <p className="text-sm text-stone-600 max-w-sm mx-auto leading-relaxed">
                Tap below to view a quick sponsor page for 10 seconds to unlock Handwritten Cards free.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleOpenDirectSponsor}
                  className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-stone-900 hover:bg-stone-800 text-[#FCF8EF] text-xs font-bold uppercase tracking-wider shadow-lg transition cursor-pointer"
                >
                  Open Sponsor Ad &amp; Unlock
                </button>
              </div>
              <p className="text-[11px] text-stone-400">
                Opens in a new tab • Your card stays saved right here
              </p>
            </div>
          )}

          {phase === 'direct_countdown' && (
            <div className="text-center space-y-4 py-4">
              <h2
                id="reward-modal-title"
                className="font-serif text-2xl text-stone-900 leading-snug"
              >
                Unlocking Your Card…
              </h2>
              <p className="text-sm text-stone-600">
                Sponsor page opened. Your Handwritten Card unlocks in{' '}
                <span className="font-bold text-stone-900">{secondsLeft}s</span>.
              </p>
              <div className="w-full h-2 rounded-full bg-stone-200 overflow-hidden">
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
                className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-stone-900 hover:bg-stone-800 text-[#FCF8EF] text-xs font-bold uppercase tracking-wider transition cursor-pointer"
              >
                Try Again
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
