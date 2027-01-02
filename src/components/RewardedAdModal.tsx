import React, { useEffect, useRef, useState } from 'react';

export interface RewardedAdModalProps {
  isOpen: boolean;
  draftId: string;
  featureKey?: 'doodles' | 'handwritten_card';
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
const MAX_AD_SECONDS = 15;
const VAST_WATCHDOG_MS = 4000;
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
  featureKey = 'doodles',
  onClose,
  onUnlocked,
}: RewardedAdModalProps) {
  const [phase, setPhase] = useState<ModalPhase>('intro');
  const [secondsLeft, setSecondsLeft] = useState<number>(MIN_WATCH_SECONDS);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [statusText, setStatusText] = useState<string>('Status: idle');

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
  const adCountdownTimerRef = useRef<number | null>(null);
  const adPlayStartedAtRef = useRef<number>(0);
  const initAbortRef = useRef<AbortController | null>(null);
  const initTimeoutRef = useRef<number | null>(null);
  const mountedRef = useRef<boolean>(true);

  const directLinkUrl = getDirectLinkUrl();
  const canClose = phase === 'intro' || phase === 'direct' || phase === 'error';

  const clearTimers = () => {
    if (watchdogTimerRef.current !== null) {
      window.clearTimeout(watchdogTimerRef.current);
      watchdogTimerRef.current = null;
    }
    if (adPollTimerRef.current !== null) {
      window.clearInterval(adPollTimerRef.current);
      adPollTimerRef.current = null;
    }
    if (adCountdownTimerRef.current !== null) {
      window.clearInterval(adCountdownTimerRef.current);
      adCountdownTimerRef.current = null;
    }
    if (initTimeoutRef.current !== null) {
      window.clearTimeout(initTimeoutRef.current);
      initTimeoutRef.current = null;
    }
  };

  const destroyPlayer = () => {
    clearTimers();
    if (initAbortRef.current) {
      try {
        initAbortRef.current.abort();
      } catch {
        // Ignore abort errors
      }
      initAbortRef.current = null;
    }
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
      setStatusText('Status: idle');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  // Prevent Escape key from closing the modal while the ad or unlock is running
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (canClose) {
          destroyPlayer();
          onClose();
        } else {
          e.preventDefault();
          e.stopPropagation();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, canClose, onClose]);

  const handleClose = () => {
    if (!canClose) return;
    destroyPlayer();
    onClose();
  };

  const switchToDirectFallback = (reason: string) => {
    if (!mountedRef.current || completingRef.current || adEndedRef.current) return;
    destroyPlayer();
    adPlayingRef.current = false;
    setSecondsLeft(MIN_WATCH_SECONDS);
    setStatusText(`Status: ${reason}`);
    setPhase((prev) =>
      prev === 'completing' || prev === 'error' || prev === 'direct_countdown' ? prev : 'direct'
    );
  };

  const finalizeUnlock = async (nonceToUse?: string) => {
    const nonce = (nonceToUse || activeNonceRef.current).trim();
    if (!nonce || completingRef.current) return;
    completingRef.current = true;
    clearTimers();
    setPhase('completing');
    setStatusText('Status: unlocking...');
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

      setStatusText('Status: unlocked');
      destroyPlayer();
      onUnlocked(draftId);
      onClose();
    } catch (err: any) {
      completingRef.current = false;
      const msg = err?.message || 'Verification failed. Please try again.';
      setErrorMsg(msg);
      setStatusText(`Status: error (${msg})`);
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

      // Start the 5s VAST watchdog only once playback initialization begins (after /api/rewards/init returns)
      if (watchdogTimerRef.current !== null) {
        window.clearTimeout(watchdogTimerRef.current);
      }
      watchdogTimerRef.current = window.setTimeout(() => {
        if (!cancelled && !adPlayingRef.current && !adEndedRef.current && !completingRef.current) {
          switchToDirectFallback('timeout (4s)');
        }
      }, VAST_WATCHDOG_MS);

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

      // Switch to manual sponsor link immediately if the video element hits a media/CORS error before ad playback begins
      video.addEventListener('error', () => {
        if (!cancelled && !adPlayingRef.current && !adEndedRef.current && !completingRef.current) {
          switchToDirectFallback('media/CORS error');
        }
      });

      container.appendChild(video);
      videoElRef.current = video;

      try {
        setStatusText('Status: loading VAST...');
        // @ts-expect-error fluid-player ships CSS without a .d.ts stub
        await import('fluid-player/src/css/fluidplayer.css');
        const mod = await import('fluid-player');
        const fluidPlayer = (mod as any).default || mod;
        if (cancelled || typeof fluidPlayer !== 'function') {
          if (!cancelled) switchToDirectFallback('fluid-player failed to load');
          return;
        }

        const vastUrl = getVastUrl();
        const player = fluidPlayer(video, {
          // Disable credentials so VAST servers returning Access-Control-Allow-Origin: * are not blocked by CORS
          onBeforeXMLHttpRequest: (request: XMLHttpRequest) => {
            request.withCredentials = false;
          },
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
            adClickable: false,
            allowVpaid: false,
            vastTimeout: 3800,
            maxAllowedVastTagRedirects: 2,
            vastAdvanced: {
              vastLoadedCallback: () => {
                if (!cancelled && mountedRef.current) {
                  setStatusText('Status: VAST loaded');
                }
              },
              noVastVideoCallback: () => {
                if (!cancelled) switchToDirectFallback('noVastVideo');
              },
              vastVideoSkippedCallback: () => {
                if (!cancelled && mountedRef.current) {
                  setStatusText('Status: VAST skipped');
                }
              },
              vastVideoEndedCallback: () => {
                if (cancelled || !mountedRef.current) return;
                adEndedRef.current = true;
                clearTimers();
                const refStart = serverCreatedAtRef.current || Date.now();
                const remaining = Math.max(0, Math.ceil((MIN_WATCH_SECONDS * 1000 - (Date.now() - refStart)) / 1000));
                if (remaining > 0) {
                  setSecondsLeft(remaining);
                  countdownStartedAtRef.current = Date.now() - (MIN_WATCH_SECONDS - remaining) * 1000;
                  setStatusText(`Finishing unlock in ${remaining}s`);
                  setPhase('direct_countdown');
                } else {
                  setStatusText('Verifying unlock');
                  void finalizeUnlock(activeNonceRef.current);
                }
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
        } catch (err: any) {
          if (!cancelled && mountedRef.current) {
            setStatusText(`Status: play error (${err?.message || 'unknown'})`);
          }
        }

        adPollTimerRef.current = window.setInterval(() => {
          if (detectAdPlaybackStarted()) {
            adPlayingRef.current = true;
            adPlayStartedAtRef.current = Date.now();
            setSecondsLeft(MIN_WATCH_SECONDS);
            setStatusText(`Sponsor clip playing (${MIN_WATCH_SECONDS}s)`);
            if (watchdogTimerRef.current !== null) {
              window.clearTimeout(watchdogTimerRef.current);
              watchdogTimerRef.current = null;
            }
            if (adPollTimerRef.current !== null) {
              window.clearInterval(adPollTimerRef.current);
              adPollTimerRef.current = null;
            }
            // Enforce a predictable countdown and cap long or stalled third-party VAST clips at 15s
            adCountdownTimerRef.current = window.setInterval(() => {
              if (cancelled || !mountedRef.current || adEndedRef.current || completingRef.current) return;
              const elapsedSec = Math.floor((Date.now() - adPlayStartedAtRef.current) / 1000);
              const left = Math.max(0, MAX_AD_SECONDS - elapsedSec);
              setSecondsLeft(left);
              setStatusText(left > 0 ? `Finishing in ${left}s` : 'Verifying unlock');
              if (elapsedSec >= MAX_AD_SECONDS) {
                adEndedRef.current = true;
                clearTimers();
                void finalizeUnlock(activeNonceRef.current);
              }
            }, 250);
          }
        }, 250);
      } catch (err: any) {
        if (!cancelled) switchToDirectFallback(`error (${err?.message || 'player init failed'})`);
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
    setStatusText('Status: initializing session...');
    setErrorMsg('');
    completingRef.current = false;
    adEndedRef.current = false;
    adPlayingRef.current = false;
    setSecondsLeft(MIN_WATCH_SECONDS);

    const controller = new AbortController();
    let timedOut = false;
    initAbortRef.current = controller;
    initTimeoutRef.current = window.setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, 12000);

    try {
      const res = await fetch('/api/rewards/init', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ draftId, featureKey }),
        signal: controller.signal,
      });
      if (initTimeoutRef.current !== null) {
        window.clearTimeout(initTimeoutRef.current);
        initTimeoutRef.current = null;
      }
      if (initAbortRef.current === controller) {
        initAbortRef.current = null;
      }
      if (!mountedRef.current || controller.signal.aborted) return;

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        clearTimers();
        throw new Error(data?.error || 'Could not start sponsor clip. Please try again.');
      }

      if (data?.alreadyUnlocked) {
        clearTimers();
        setStatusText('Status: already unlocked');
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
      setStatusText('Status: loading VAST...');
      setPhase('playing');
    } catch (err: any) {
      if (initTimeoutRef.current !== null) {
        window.clearTimeout(initTimeoutRef.current);
        initTimeoutRef.current = null;
      }
      if (initAbortRef.current === controller) {
        initAbortRef.current = null;
      }
      if (!mountedRef.current || (err?.name === 'AbortError' && !timedOut)) return;
      clearTimers();
      const msg = timedOut
        ? 'Connection timed out while starting sponsor clip. Please try again.'
        : err?.message || 'Could not start reward session. Please try again.';
      setErrorMsg(msg);
      setStatusText(`Status: error (${msg})`);
      setPhase('error');
    }
  };

  // Manual link click handler — browser opens <a target="_blank"> natively, no auto window.open
  const handleManualSponsorClick = () => {
    countdownStartedAtRef.current = Date.now();
    setSecondsLeft(MIN_WATCH_SECONDS);
    setStatusText('Status: sponsor page opened (10s countdown)');
    setPhase('direct_countdown');
  };

  // Visible 10-second countdown after user clicks the manual sponsor link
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
        .pw-reward-player .vast_skip_button,
        .pw-reward-player .vast_click_through,
        .pw-reward-player .fluid_ad_cta,
        .pw-reward-player a[href] {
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
          {canClose ? (
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close unlock dialog"
              className="px-2.5 py-1 rounded-full text-xs font-medium text-stone-500 hover:text-stone-900 hover:bg-stone-200/70 transition cursor-pointer"
            >
              Close
            </button>
          ) : (
            <span className="px-2.5 py-1 rounded-full text-[11px] font-medium text-stone-500 select-none">
              {phase === 'direct_countdown'
                ? `Unlocking in ${secondsLeft}s`
                : phase === 'completing'
                  ? 'Unlocking…'
                  : 'Ad in progress'}
            </span>
          )}
        </div>

        <div className="p-6 space-y-5">
          {phase === 'intro' && (
            <div className="text-center space-y-4 py-2">
              <h2
                id="reward-modal-title"
                className="font-serif text-2xl sm:text-3xl text-stone-900 leading-snug"
              >
                Unlock Doodles
              </h2>
              <p className="text-sm text-stone-600 max-w-sm mx-auto leading-relaxed">
                Watch a short sponsor clip to unlock Doodles for free.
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
                  onClick={handleClose}
                  className="text-xs font-medium text-stone-500 hover:text-stone-800 px-3 py-2 cursor-pointer"
                >
                  Not now
                </button>
              </div>
              <p className="text-[11px] text-stone-400">
                Only once per doodle • Instant share link after the clip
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
                onClickCapture={(ev) => {
                  const target = ev.target as HTMLElement | null;
                  if (target?.closest('a, .vast_click_through, .fluid_ad_cta, .vast_video_loading')) {
                    ev.preventDefault();
                    ev.stopPropagation();
                  }
                }}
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
                Video ad was unavailable. Open the sponsor page in a new tab to unlock Doodles free.
              </p>
              <div className="pt-2">
                <a
                  href={directLinkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleManualSponsorClick}
                  className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-stone-900 hover:bg-stone-800 text-[#FCF8EF] text-xs font-bold uppercase tracking-wider shadow-lg transition"
                >
                  Open sponsor page in a new tab
                </a>
              </div>
              <p className="text-[11px] text-stone-400">
                No automatic redirect • Your card stays saved right here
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
                Unlocking Doodles in{' '}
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

        {/* Calm status line */}
        <div className="px-6 py-2.5 bg-stone-900/5 border-t border-[#C5A467]/20 text-center">
          <p className="text-[11px] font-mono text-stone-600 break-words">
            {phase === 'playing' || phase === 'direct_countdown'
              ? `${statusText}. Your doodle stays saved right here.`
              : 'Your doodle stays saved right here.'}
          </p>
        </div>
      </div>
    </div>
  );
}
