import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Camera,
  Check,
  ChevronLeft,
  Copy,
  Eraser,
  MessageCircle,
  PenTool,
  Share2,
  Undo2,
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

export default function ChristmasHandwritten() {
  const [searchParams] = useSearchParams();
  const sharedSlug = (searchParams.get('c') || '').trim();

  useDocumentMetadata({
    title: 'Handwritten Christmas Card & Wish Delivery | PreciousWishes',
    description:
      'Write a handwritten Christmas card online or upload a photo of your real note on paper, then share instant Christmas wish delivery via WhatsApp for free.',
    canonicalUrl: 'https://preciouswishes.com/christmas/handwritten',
    noindex: Boolean(sharedSlug),
  });

  // Shared card viewer state
  const [loadingShared, setLoadingShared] = useState<boolean>(Boolean(sharedSlug));
  const [sharedImageUrl, setSharedImageUrl] = useState<string>('');
  const [sharedError, setSharedError] = useState<string>('');

  // Drawing canvas state
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const strokesRef = useRef<Stroke[]>([]);
  const activeStrokeRef = useRef<Stroke | null>(null);
  const [hasInk, setHasInk] = useState<boolean>(false);
  const [inkColor, setInkColor] = useState<string>(INK_COLORS[0].value);
  const [penSize, setPenSize] = useState<number>(PEN_SIZES[1].value);

  // Mode: draw directly or upload a photo of handwriting on paper
  const [inputMode, setInputMode] = useState<'draw' | 'upload'>('draw');
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [uploadedPreviewUrl, setUploadedPreviewUrl] = useState<string>('');
  const [uploadProcessing, setUploadProcessing] = useState<boolean>(false);

  // Sharing state
  const [saving, setSaving] = useState<boolean>(false);
  const [shareUrl, setShareUrl] = useState<string>('');
  const [shareError, setShareError] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);
  const [revealed, setRevealed] = useState<boolean>(false);

  // Load shared handwritten card when ?c=slug is present
  useEffect(() => {
    if (!sharedSlug) {
      setLoadingShared(false);
      setSharedImageUrl('');
      setSharedError('');
      return;
    }

    let cancelled = false;
    setLoadingShared(true);
    setSharedError('');

    fetchCardBySlug(sharedSlug)
      .then((record) => {
        if (cancelled) return;
        const imgUrl =
          typeof record?.payload?.imageDataUrl === 'string'
            ? record.payload.imageDataUrl
            : '';
        if (imgUrl && imgUrl.startsWith('data:image/')) {
          setSharedImageUrl(imgUrl);
          setRevealed(false);
          window.setTimeout(() => setRevealed(true), 80);
        } else {
          setSharedError('This handwritten card could not be found.');
        }
      })
      .catch(() => {
        if (!cancelled) setSharedError('Could not load this handwritten card.');
      })
      .finally(() => {
        if (!cancelled) setLoadingShared(false);
      });

    return () => {
      cancelled = true;
    };
  }, [sharedSlug]);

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

    // Subtle double hairline stationery border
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
    if (sharedSlug || inputMode !== 'draw') return;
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
  }, [sharedSlug, inputMode, redrawCanvas]);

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

  const handleUploadPhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setShareError('Please upload a clear photo (JPG, PNG, or WebP).');
      return;
    }

    setUploadProcessing(true);
    setShareError('');
    setShareUrl('');

    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const cardW = 1200;
        const cardH = 900;
        const off = document.createElement('canvas');
        off.width = cardW;
        off.height = cardH;
        const ctx = off.getContext('2d');
        if (!ctx) {
          setUploadProcessing(false);
          return;
        }

        // Cream cotton card backdrop
        ctx.fillStyle = CARD_BG;
        ctx.fillRect(0, 0, cardW, cardH);

        // Subtle gold border frame
        ctx.strokeStyle = 'rgba(154, 110, 40, 0.32)';
        ctx.lineWidth = 2;
        ctx.strokeRect(26, 26, cardW - 52, cardH - 52);

        // Fit uploaded photo inside the card margins with clean paper blend
        const pad = 64;
        const maxW = cardW - pad * 2;
        const maxH = cardH - pad * 2;
        const scale = Math.min(maxW / img.width, maxH / img.height);
        const drawW = img.width * scale;
        const drawH = img.height * scale;
        const drawX = (cardW - drawW) / 2;
        const drawY = (cardH - drawH) / 2;

        // Slightly boost contrast & brightness so white paper vanishes into cream card
        ctx.save();
        ctx.filter = 'contrast(1.32) brightness(1.08) saturate(0.95)';
        ctx.globalCompositeOperation = 'multiply';
        ctx.drawImage(img, drawX, drawY, drawW, drawH);
        ctx.restore();

        let dataUrl = off.toDataURL('image/webp', 0.86);
        if (!dataUrl.startsWith('data:image/webp')) {
          dataUrl = off.toDataURL('image/jpeg', 0.86);
        }
        setUploadedPreviewUrl(dataUrl);
        setUploadProcessing(false);
      };
      img.onerror = () => {
        setShareError('Could not read that image. Please try another photo.');
        setUploadProcessing(false);
      };
      img.src = String(reader.result || '');
    };
    reader.readAsDataURL(file);
    // Reset input so choosing the same file again triggers onChange
    e.target.value = '';
  };

  const canShare = inputMode === 'draw' ? hasInk : Boolean(uploadedPreviewUrl);

  const handleCreateShareLink = async () => {
    if (!canShare) return;
    setSaving(true);
    setShareError('');

    try {
      let imageDataUrl = '';
      if (inputMode === 'draw') {
        if (!canvasRef.current) return;
        // Export compact WebP image (falls back to JPEG if browser lacks WebP encode)
        imageDataUrl = canvasRef.current.toDataURL('image/webp', 0.85);
        if (!imageDataUrl.startsWith('data:image/webp')) {
          imageDataUrl = canvasRef.current.toDataURL('image/jpeg', 0.85);
        }
      } else {
        imageDataUrl = uploadedPreviewUrl;
      }

      const result = await createShortCard({
        cardType: 'christmas',
        title: 'Handwritten Christmas Card',
        message: 'A handwritten Christmas note for you.',
        occasion: 'christmas',
        themeId: 'christmas-handwritten',
        payload: {
          mode: inputMode === 'upload' ? 'handwritten-photo' : 'handwritten',
          imageDataUrl,
        },
      });

      if (!result.savedRemotely) {
        setShareError('Could not save your handwritten card to the server. Please try again.');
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
    const text = `I wrote you a handwritten Christmas card: ${shareUrl}`;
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
          Handwritten Christmas Card
        </span>
        <div className="w-20 sm:w-28" aria-hidden="true" />
      </header>

      <main className="relative z-10 flex-1 w-full max-w-3xl mx-auto px-4 py-6 sm:py-10 flex flex-col items-center justify-center gap-5">
        {sharedSlug ? (
          /* SHARED VIEW MODE */
          <div className="w-full space-y-5 text-center">
            {loadingShared ? (
              <div className="py-20 text-sm text-stone-300">Opening handwritten card...</div>
            ) : sharedError ? (
              <div className="p-8 rounded-2xl bg-stone-900/80 border border-stone-800 space-y-4">
                <p className="text-sm text-stone-200">{sharedError}</p>
                <Link
                  to="/christmas/handwritten"
                  className="inline-flex items-center px-5 py-2.5 rounded-full bg-amber-400 hover:bg-amber-300 text-stone-950 text-xs font-bold transition"
                >
                  Write a Handwritten Card
                </Link>
              </div>
            ) : (
              <>
                <div className="relative w-full pt-3">
                  {/* Subtle pull-out card reveal */}
                  <div
                    className={`rounded-2xl overflow-hidden border-2 border-[#C5A467]/60 shadow-2xl bg-[#FCF8EF] transition-all duration-1000 ease-out ${
                      revealed ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-10 opacity-0 scale-[0.97]'
                    }`}
                  >
                    <img
                      src={sharedImageUrl}
                      alt="Handwritten Christmas card"
                      className="w-full h-auto block"
                    />
                  </div>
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
          /* WRITING / PHOTO UPLOAD MODE */
          <>
            <p className="text-xs sm:text-sm text-stone-300 text-center">
              Write directly on the card or upload a photo of your handwriting, then share your link.
            </p>

            {/* Simple 2-option toggle */}
            <div className="inline-flex p-1 rounded-full bg-stone-900/90 border border-stone-800">
              <button
                type="button"
                onClick={() => {
                  setInputMode('draw');
                  setShareUrl('');
                  setShareError('');
                }}
                className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                  inputMode === 'draw'
                    ? 'bg-[#FCF8EF] text-stone-900 shadow-xs'
                    : 'text-stone-300 hover:text-white'
                }`}
              >
                <PenTool size={13} />
                <span>Write on Card</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setInputMode('upload');
                  setShareUrl('');
                  setShareError('');
                }}
                className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                  inputMode === 'upload'
                    ? 'bg-[#FCF8EF] text-stone-900 shadow-xs'
                    : 'text-stone-300 hover:text-white'
                }`}
              >
                <Camera size={13} />
                <span>Upload Photo</span>
              </button>
            </div>

            {inputMode === 'draw' ? (
              <>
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
              </>
            ) : (
              /* Upload Photo of Handwriting on Paper */
              <div className="w-full">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleUploadPhoto}
                  className="hidden"
                />
                {!uploadedPreviewUrl ? (
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={uploadProcessing}
                    className="w-full aspect-[4/3] sm:aspect-[5/4] rounded-2xl border-2 border-dashed border-[#C5A467]/55 bg-[#FCF8EF]/95 hover:bg-[#FCF8EF] text-stone-800 flex flex-col items-center justify-center gap-3 p-6 transition cursor-pointer shadow-2xl"
                  >
                    <div className="w-12 h-12 rounded-full bg-stone-900/10 flex items-center justify-center text-stone-700">
                      <Camera size={22} />
                    </div>
                    <div className="text-center space-y-1">
                      <p className="text-sm font-semibold text-stone-900">
                        {uploadProcessing ? 'Blending onto card...' : 'Tap to upload a photo of your note'}
                      </p>
                      <p className="text-xs text-stone-500">
                        White paper blends automatically onto the cream card
                      </p>
                    </div>
                  </button>
                ) : (
                  <div className="relative rounded-2xl overflow-hidden border-2 border-[#C5A467]/55 shadow-2xl bg-[#FCF8EF]">
                    <img
                      src={uploadedPreviewUrl}
                      alt="Uploaded handwritten note preview"
                      className="w-full h-auto block"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setUploadedPreviewUrl('');
                        setShareUrl('');
                      }}
                      className="absolute top-3 right-3 inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-stone-900/80 hover:bg-stone-900 text-white text-[11px] font-semibold cursor-pointer"
                    >
                      <X size={12} />
                      <span>Replace</span>
                    </button>
                  </div>
                )}
              </div>
            )}

            {shareError && (
              <p className="text-xs text-rose-300 text-center">{shareError}</p>
            )}

            {/* Primary Share Action */}
            {!shareUrl ? (
              <button
                type="button"
                onClick={handleCreateShareLink}
                disabled={!canShare || saving || uploadProcessing}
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
