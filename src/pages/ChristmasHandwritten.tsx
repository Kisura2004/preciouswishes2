import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Check,
  ChevronLeft,
  Copy,
  Eraser,
  MessageCircle,
  Music,
  Share2,
  Undo2,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { useDocumentMetadata } from '../hooks/useDocumentMetadata';
import { createShortCard, fetchCardBySlug } from '../lib/cardApi';
import { SnowfallAnimationLayer } from '../components/ChristmasAssets';

interface StrokePoint {
  x: number;
  y: number;
}

interface Stroke {
  color: string;
  size: number;
  points: StrokePoint[];
}

const INK_COLORS = [
  { id: 'charcoal', label: 'Charcoal Ink', value: '#1C1917' },
  { id: 'pine', label: 'Deep Pine', value: '#1B4332' },
  { id: 'crimson', label: 'Crimson', value: '#8B1E2E' },
  { id: 'gold', label: 'Antique Gold', value: '#9A6E28' },
] as const;

const PEN_SIZES = [
  { id: 'fine', label: 'Fine', value: 2.2 },
  { id: 'medium', label: 'Medium', value: 4 },
  { id: 'bold', label: 'Bold', value: 7 },
] as const;

const CARD_BG = '#FCF8EF';
const MAX_MP3_BYTES = 3 * 1024 * 1024; // 3 MB limit for reliable Vercel/Supabase save

function sanitizeMp3Source(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('data:audio/')) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    if (
      (parsed.protocol === 'https:' || parsed.protocol === 'http:') &&
      /\.mp3(\?|$)/i.test(parsed.pathname + parsed.search)
    ) {
      return parsed.toString();
    }
  } catch {
    // invalid URL
  }
  return '';
}

export default function ChristmasHandwritten() {
  const [searchParams] = useSearchParams();
  const sharedSlug = (searchParams.get('c') || '').trim();

  useDocumentMetadata({
    title: 'Hand Written Card | PreciousWishes',
    description:
      'Write a personal hand written card online, attach your own MP3 track, and share an instant reveal link that plays as your note fades in.',
    canonicalUrl: 'https://preciouswishes.com/christmas/handwritten',
    noindex: Boolean(sharedSlug),
  });

  // Shared card viewer state
  const [loadingShared, setLoadingShared] = useState<boolean>(Boolean(sharedSlug));
  const [sharedImageUrl, setSharedImageUrl] = useState<string>('');
  const [sharedMp3Src, setSharedMp3Src] = useState<string>('');
  const [sharedError, setSharedError] = useState<string>('');
  const [revealed, setRevealed] = useState<boolean>(false);
  const [imageReady, setImageReady] = useState<boolean>(false);
  const [audioReady, setAudioReady] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const startedRef = useRef<boolean>(false);

  // Drawing canvas state
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const strokesRef = useRef<Stroke[]>([]);
  const activeStrokeRef = useRef<Stroke | null>(null);
  const [hasInk, setHasInk] = useState<boolean>(false);
  const [inkColor, setInkColor] = useState<string>(INK_COLORS[0].value);
  const [penSize, setPenSize] = useState<number>(PEN_SIZES[1].value);

  // Optional custom MP3 track (upload .mp3 OR paste direct .mp3 URL)
  const mp3InputRef = useRef<HTMLInputElement | null>(null);
  const [mp3DataOrUrl, setMp3DataOrUrl] = useState<string>('');
  const [mp3FileName, setMp3FileName] = useState<string>('');
  const [mp3UrlInput, setMp3UrlInput] = useState<string>('');

  // Sharing state
  const [saving, setSaving] = useState<boolean>(false);
  const [shareUrl, setShareUrl] = useState<string>('');
  const [shareError, setShareError] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);

  // Fetch card metadata + image + MP3 URL, then preload & decode image before starting reveal
  useEffect(() => {
    if (!sharedSlug) {
      setLoadingShared(false);
      setSharedImageUrl('');
      setSharedMp3Src('');
      setSharedError('');
      setRevealed(false);
      setImageReady(false);
      setAudioReady(false);
      startedRef.current = false;
      return;
    }

    let cancelled = false;
    setLoadingShared(true);
    setSharedError('');
    setRevealed(false);
    setImageReady(false);
    setAudioReady(false);
    startedRef.current = false;

    fetchCardBySlug(sharedSlug)
      .then((record) => {
        if (cancelled) return;
        const imgUrl =
          typeof record?.payload?.imageDataUrl === 'string'
            ? record.payload.imageDataUrl
            : '';
        const rawTrack =
          typeof record?.payload?.trackUrl === 'string'
            ? sanitizeMp3Source(record.payload.trackUrl)
            : '';

        if (imgUrl && imgUrl.startsWith('data:image/')) {
          setSharedImageUrl(imgUrl);
          setSharedMp3Src(rawTrack);
          if (!rawTrack) {
            setAudioReady(true);
          }

          // Pre-decode image in memory so it renders instantaneously on frame 1
          const preloadImg = new Image();
          preloadImg.decoding = 'sync';
          preloadImg.src = imgUrl;
          const markDecoded = () => {
            if (!cancelled) setImageReady(true);
          };
          if (typeof preloadImg.decode === 'function') {
            preloadImg.decode().then(markDecoded).catch(markDecoded);
          } else {
            preloadImg.onload = markDecoded;
            preloadImg.onerror = markDecoded;
          }
        } else {
          setSharedError('This hand written card could not be found.');
        }
      })
      .catch(() => {
        if (!cancelled) setSharedError('Could not load this hand written card.');
      })
      .finally(() => {
        if (!cancelled) setLoadingShared(false);
      });

    return () => {
      cancelled = true;
    };
  }, [sharedSlug]);

  // Wait for MP3 to buffer enough to play smoothly (canplay / HAVE_CURRENT_DATA) with fast safety timeout
  useEffect(() => {
    if (!sharedSlug || !sharedMp3Src || loadingShared) return;
    const audio = audioRef.current;
    if (!audio) return;

    const markReady = () => setAudioReady(true);
    if (audio.readyState >= 2) {
      markReady();
      return;
    }

    audio.addEventListener('canplay', markReady, { once: true });
    audio.addEventListener('loadeddata', markReady, { once: true });
    audio.addEventListener('error', markReady, { once: true });
    const safetyTimer = window.setTimeout(markReady, 2200);

    return () => {
      window.clearTimeout(safetyTimer);
      audio.removeEventListener('canplay', markReady);
      audio.removeEventListener('loadeddata', markReady);
      audio.removeEventListener('error', markReady);
    };
  }, [sharedSlug, sharedMp3Src, loadingShared]);

  // Start MP3 playback AND 8s top-to-bottom fade-in on the EXACT same frame once ready
  useEffect(() => {
    if (!sharedSlug || !sharedImageUrl || loadingShared || startedRef.current) return;
    if (!imageReady || !audioReady) return;

    startedRef.current = true;
    const audio = audioRef.current;
    let unlockListenerAttached = false;
    const unlockOnGesture = () => {
      audio?.play().catch(() => {});
    };

    const rafId = window.requestAnimationFrame(() => {
      setRevealed(true);
      if (audio && sharedMp3Src) {
        audio.currentTime = 0;
        const playPromise = audio.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {
            unlockListenerAttached = true;
            window.addEventListener('pointerdown', unlockOnGesture, { once: true, passive: true });
          });
        }
      }
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      if (unlockListenerAttached) {
        window.removeEventListener('pointerdown', unlockOnGesture);
      }
    };
  }, [sharedSlug, sharedImageUrl, sharedMp3Src, loadingShared, imageReady, audioReady]);

  const redrawCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = canvas.width / dpr;
    const height = canvas.height / dpr;

    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Warm cream cotton stationery background
    ctx.fillStyle = CARD_BG;
    ctx.fillRect(0, 0, width, height);

    // Subtle hairline stationery border
    ctx.strokeStyle = 'rgba(154, 110, 40, 0.28)';
    ctx.lineWidth = 1;
    ctx.strokeRect(12, 12, width - 24, height - 24);

    // Subtle ruled writing lines
    ctx.strokeStyle = 'rgba(120, 108, 92, 0.12)';
    ctx.lineWidth = 1;
    const lineStep = 42;
    for (let y = 78; y < height - 32; y += lineStep) {
      ctx.beginPath();
      ctx.moveTo(28, y);
      ctx.lineTo(width - 28, y);
      ctx.stroke();
    }

    // Draw all completed strokes + active stroke with smooth quadratic curves
    const allStrokes = activeStrokeRef.current
      ? [...strokesRef.current, activeStrokeRef.current]
      : strokesRef.current;

    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    for (const stroke of allStrokes) {
      if (stroke.points.length === 0) continue;
      ctx.strokeStyle = stroke.color;
      ctx.fillStyle = stroke.color;
      ctx.lineWidth = stroke.size;

      if (stroke.points.length === 1) {
        const pt = stroke.points[0];
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, stroke.size / 2, 0, Math.PI * 2);
        ctx.fill();
        continue;
      }

      ctx.beginPath();
      ctx.moveTo(stroke.points[0].x, stroke.points[0].y);
      for (let i = 1; i < stroke.points.length - 1; i++) {
        const midX = (stroke.points[i].x + stroke.points[i + 1].x) / 2;
        const midY = (stroke.points[i].y + stroke.points[i + 1].y) / 2;
        ctx.quadraticCurveTo(stroke.points[i].x, stroke.points[i].y, midX, midY);
      }
      const last = stroke.points[stroke.points.length - 1];
      ctx.lineTo(last.x, last.y);
      ctx.stroke();
    }

    ctx.restore();
  }, []);

  // Initialize crisp responsive canvas size
  useEffect(() => {
    if (sharedSlug) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const setupSize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      redrawCanvas();
    };

    setupSize();
    window.addEventListener('resize', setupSize);
    return () => window.removeEventListener('resize', setupSize);
  }, [sharedSlug, redrawCanvas]);

  const getPoint = (e: React.PointerEvent<HTMLCanvasElement>): StrokePoint => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    e.currentTarget.setPointerCapture(e.pointerId);
    activeStrokeRef.current = {
      color: inkColor,
      size: penSize,
      points: [getPoint(e)],
    };
    setHasInk(true);
    setShareUrl('');
    setShareError('');
    redrawCanvas();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!activeStrokeRef.current) return;
    activeStrokeRef.current.points.push(getPoint(e));
    redrawCanvas();
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!activeStrokeRef.current) return;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore if already released
    }
    strokesRef.current.push(activeStrokeRef.current);
    activeStrokeRef.current = null;
    redrawCanvas();
  };

  const handleUndo = () => {
    if (strokesRef.current.length === 0) return;
    strokesRef.current.pop();
    setHasInk(strokesRef.current.length > 0);
    setShareUrl('');
    redrawCanvas();
  };

  const handleClear = () => {
    strokesRef.current = [];
    activeStrokeRef.current = null;
    setHasInk(false);
    setShareUrl('');
    setShareError('');
    redrawCanvas();
  };

  const handleMp3FileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const isMp3 = file.type === 'audio/mpeg' || /\.mp3$/i.test(file.name);
    if (!isMp3) {
      setShareError('Please choose an MP3 (.mp3) audio file.');
      e.target.value = '';
      return;
    }
    if (file.size > MAX_MP3_BYTES) {
      setShareError('Please choose an MP3 file under 3 MB, or paste a direct .mp3 link.');
      e.target.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (result.startsWith('data:audio/')) {
        setMp3DataOrUrl(result);
        setMp3FileName(file.name);
        setMp3UrlInput('');
        setShareUrl('');
        setShareError('');
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleClearMp3 = () => {
    setMp3DataOrUrl('');
    setMp3FileName('');
    setMp3UrlInput('');
    setShareUrl('');
  };

  const handleToggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    const nextMuted = !isMuted;
    audio.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const handleCreateShareLink = async () => {
    if (!hasInk || !canvasRef.current) return;

    let finalTrack = mp3DataOrUrl;
    if (!finalTrack && mp3UrlInput.trim()) {
      finalTrack = sanitizeMp3Source(mp3UrlInput);
      if (!finalTrack) {
        setShareError('Please enter a valid direct .mp3 URL, or upload an MP3 file.');
        return;
      }
    }

    setSaving(true);
    setShareError('');

    try {
      // Export compact WebP image (quality 0.76 for fast loading while keeping ink crisp)
      let imageDataUrl = canvasRef.current.toDataURL('image/webp', 0.76);
      if (!imageDataUrl.startsWith('data:image/webp')) {
        imageDataUrl = canvasRef.current.toDataURL('image/jpeg', 0.76);
      }

      const payload: Record<string, string> = {
        mode: 'handwritten',
        imageDataUrl,
      };
      if (finalTrack) {
        payload.trackUrl = finalTrack;
      }

      const result = await createShortCard({
        cardType: 'christmas',
        title: 'Hand Written Card',
        message: 'A hand written note for you.',
        occasion: 'christmas',
        themeId: 'christmas-handwritten',
        payload,
      });

      if (!result.savedRemotely) {
        setShareError('Could not save your hand written card to the server. Please try again.');
        return;
      }

      const baseOrigin = window.location.origin;
      setShareUrl(`${baseOrigin}/christmas/handwritten?c=${encodeURIComponent(result.slug)}`);
    } catch {
      setShareError('Could not generate share link. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleCopy = () => {
    if (!shareUrl) return;
    navigator.clipboard.writeText(shareUrl).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const handleWhatsAppShare = () => {
    if (!shareUrl) return;
    const text = `I wrote you a hand written card: ${shareUrl}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-[calc(100dvh-4rem)] flex flex-col bg-[#070b12] text-stone-100 font-sans relative overflow-x-clip">
      <SnowfallAnimationLayer intensity="light" className="fixed inset-0 pointer-events-none z-0" />

      {/* Minimal Header */}
      <header className="relative z-10 px-4 sm:px-6 py-3 bg-stone-900/85 backdrop-blur-md border-b border-stone-800 flex items-center justify-between gap-3">
        <Link
          to="/christmas"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-300 hover:text-white transition"
        >
          <ChevronLeft size={16} />
          <span>Christmas Studio</span>
        </Link>
        <span className="font-serif font-bold text-sm sm:text-base text-[#F5E8C7]">
          Hand Written Card
        </span>
        <div className="w-20 sm:w-28 flex justify-end">
          {sharedSlug && sharedMp3Src && (
            <button
              type="button"
              onClick={handleToggleMute}
              aria-label={isMuted ? 'Unmute track' : 'Mute track'}
              className="p-1.5 rounded-lg bg-stone-800 border border-stone-700 text-[#F5E8C7] hover:text-white transition cursor-pointer"
            >
              {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
            </button>
          )}
        </div>
      </header>

      <main className="relative z-10 flex-1 w-full max-w-3xl mx-auto px-4 py-6 sm:py-10 flex flex-col items-center justify-center gap-5">
        {sharedSlug ? (
          /* SHARED VIEW MODE — MP3 plays in sync with top-to-bottom fade-in */
          <div className="w-full space-y-5 text-center">
            {loadingShared ? (
              <div className="py-20 text-sm text-stone-300">Opening hand written card...</div>
            ) : sharedError ? (
              <div className="p-8 rounded-2xl bg-stone-900/80 border border-stone-800 space-y-4">
                <p className="text-sm text-stone-200">{sharedError}</p>
                <Link
                  to="/christmas/handwritten"
                  className="inline-flex items-center px-5 py-2.5 rounded-full bg-amber-400 hover:bg-amber-300 text-stone-950 text-xs font-bold transition"
                >
                  Write a Hand Written Card
                </Link>
              </div>
            ) : (
              <>
                {sharedMp3Src && (
                  <audio ref={audioRef} src={sharedMp3Src} preload="auto" loop playsInline className="hidden" />
                )}

                <div className="relative w-full rounded-2xl overflow-hidden border-2 border-[#C5A467]/60 shadow-2xl bg-[#FCF8EF]">
                  {(!imageReady || !audioReady) && (
                    <div className="absolute inset-0 z-10 flex items-center justify-center bg-[#FCF8EF] text-xs font-medium text-stone-500">
                      Preparing your card...
                    </div>
                  )}
                  <img
                    src={sharedImageUrl}
                    alt="Hand written card"
                    decoding="sync"
                    fetchPriority="high"
                    className="w-full h-auto block will-change-[clip-path,opacity]"
                    style={{
                      clipPath: revealed ? 'inset(0 0 0% 0)' : 'inset(0 0 100% 0)',
                      opacity: revealed ? 1 : 0.12,
                      transition:
                        'clip-path 8000ms linear, opacity 2400ms ease-out',
                    }}
                  />
                </div>

                <Link
                  to="/christmas/handwritten"
                  className="inline-flex items-center px-6 py-3 rounded-full bg-[#FCF8EF] hover:bg-white text-stone-900 text-xs font-bold transition shadow-md"
                >
                  Write Your Own Card
                </Link>
              </>
            )}
          </div>
        ) : (
          /* WRITING CANVAS MODE ONLY */
          <>
            <p className="text-xs sm:text-sm text-stone-300 text-center">
              Write your note directly on the card below, optionally attach an MP3 track, then share.
            </p>

            {/* Clean Drawing Toolbar */}
            <div className="w-full flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 rounded-2xl bg-stone-900/85 border border-stone-800">
              {/* Ink Swatches */}
              <div className="flex items-center gap-2">
                {INK_COLORS.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setInkColor(c.value)}
                    aria-label={c.label}
                    title={c.label}
                    className={`w-7 h-7 rounded-full cursor-pointer transition border-2 ${
                      inkColor === c.value ? 'border-amber-300 scale-110' : 'border-stone-600'
                    }`}
                    style={{ backgroundColor: c.value }}
                  />
                ))}
              </div>

              {/* Pen Size */}
              <div className="flex items-center gap-1.5">
                {PEN_SIZES.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPenSize(p.value)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition cursor-pointer ${
                      penSize === p.value
                        ? 'bg-amber-400 text-stone-950'
                        : 'bg-stone-800 text-stone-300 hover:text-white'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>

              {/* Undo / Clear */}
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleUndo}
                  disabled={!hasInk}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 text-[11px] font-semibold disabled:opacity-40 cursor-pointer"
                >
                  <Undo2 size={13} />
                  <span>Undo</span>
                </button>
                <button
                  type="button"
                  onClick={handleClear}
                  disabled={!hasInk}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 text-[11px] font-semibold disabled:opacity-40 cursor-pointer"
                >
                  <Eraser size={13} />
                  <span>Clear</span>
                </button>
              </div>
            </div>

            {/* Cotton Cardstock Writing Canvas */}
            <div className="w-full rounded-2xl overflow-hidden border-2 border-[#C5A467]/50 shadow-2xl bg-[#FCF8EF]">
              <canvas
                ref={canvasRef}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                className="w-full aspect-[4/3] sm:aspect-[5/4] block touch-none cursor-crosshair"
              />
            </div>

            {/* Optional Custom MP3 Track (Upload MP3 file OR paste direct .mp3 link) */}
            <div className="w-full flex flex-wrap items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-stone-900/85 border border-stone-800">
              <Music size={15} className="text-[#F5E8C7] shrink-0" />
              <input
                ref={mp3InputRef}
                type="file"
                accept=".mp3,audio/mpeg"
                onChange={handleMp3FileChange}
                className="hidden"
              />

              {mp3FileName ? (
                <div className="flex-1 flex items-center justify-between gap-2 text-xs text-stone-100">
                  <span className="truncate">{mp3FileName}</span>
                  <button
                    type="button"
                    onClick={handleClearMp3}
                    className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 text-[11px] cursor-pointer shrink-0"
                  >
                    <X size={12} />
                    <span>Remove</span>
                  </button>
                </div>
              ) : (
                <>
                  <input
                    type="url"
                    value={mp3UrlInput}
                    onChange={(e) => {
                      setMp3UrlInput(e.target.value);
                      setShareUrl('');
                      setShareError('');
                    }}
                    placeholder="Optional: paste direct .mp3 link"
                    aria-label="Optional MP3 track link"
                    className="flex-1 min-w-[160px] bg-transparent text-xs text-stone-100 placeholder:text-stone-500 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => mp3InputRef.current?.click()}
                    className="px-3 py-1.5 rounded-xl bg-stone-800 hover:bg-stone-700 border border-stone-700 text-[#F5E8C7] text-[11px] font-semibold transition cursor-pointer shrink-0"
                  >
                    Upload MP3
                  </button>
                </>
              )}
            </div>

            {shareError && (
              <p className="text-xs text-rose-300 text-center">{shareError}</p>
            )}

            {/* Primary Share Action */}
            {!shareUrl ? (
              <button
                type="button"
                onClick={handleCreateShareLink}
                disabled={!hasInk || saving}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-red-700 via-rose-700 to-amber-600 hover:from-red-600 hover:to-amber-500 text-white text-xs font-bold uppercase tracking-wider shadow-lg transition disabled:opacity-45 cursor-pointer"
              >
                <Share2 size={14} />
                <span>{saving ? 'Creating Link...' : 'Create Share Link'}</span>
              </button>
            ) : (
              <div className="w-full p-4 rounded-2xl bg-stone-900/90 border border-amber-500/30 space-y-3">
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    readOnly
                    value={shareUrl}
                    className="flex-1 px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-700 text-xs text-stone-100 select-all"
                  />
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 text-xs font-bold cursor-pointer shrink-0"
                  >
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                <button
                  type="button"
                  onClick={handleWhatsAppShare}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20ba5a] text-white text-xs font-bold transition cursor-pointer"
                >
                  <MessageCircle size={15} />
                  <span>Share on WhatsApp</span>
                </button>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
