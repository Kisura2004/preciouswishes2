import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Check,
  ChevronLeft,
  Copy,
  Eraser,
  Maximize2,
  MessageCircle,
  Minimize2,
  Music,
  Share2,
  Undo2,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { useDocumentMetadata } from '../hooks/useDocumentMetadata';
import { trackCustomEvent } from '../hooks/usePageTracker';
import { createShortCard, fetchCardBySlug } from '../lib/cardApi';
import { SnowfallAnimationLayer } from '../components/ChristmasAssets';
import RewardedAdModal from '../components/RewardedAdModal';

const HW_DRAFT_KEY = 'pw_hw_draft_id';
const hwUnlockKey = (draftId: string) => `pw_hw_unlocked_${draftId}`;

function getOrCreateDraftId(): string {
  if (typeof window === 'undefined') return 'hw_ssr';
  try {
    const existing = window.sessionStorage.getItem(HW_DRAFT_KEY);
    if (existing && existing.length >= 8) return existing;
    const generated =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? `hw_${crypto.randomUUID()}`
        : `hw_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
    window.sessionStorage.setItem(HW_DRAFT_KEY, generated);
    return generated;
  } catch {
    return `hw_${Date.now()}`;
  }
}

interface StrokePoint {
  x: number;
  y: number;
}

interface Stroke {
  color: string;
  size: number;
  points: StrokePoint[];
  isEraser?: boolean;
}

const INK_COLORS = [
  { id: 'charcoal', label: 'Charcoal Ink', value: '#1C1917' },
  { id: 'pine', label: 'Deep Pine', value: '#1B4332' },
  { id: 'crimson', label: 'Crimson', value: '#8B1E2E' },
  { id: 'gold', label: 'Antique Gold', value: '#9A6E28' },
] as const;

const PEN_SIZES = [
  { id: 'fine', label: 'Fine', value: 3 },
  { id: 'medium', label: 'Medium', value: 5.5 },
  { id: 'bold', label: 'Bold', value: 9.5 },
] as const;

// Fixed logical stationery dimensions — consistent across every phone, tablet & desktop browser
const CANVAS_WIDTH = 1000;
const CANVAS_HEIGHT = 1250;
const CARD_BG = '#FCF8EF';

// Audio compression limits for fast loading & universal browser playback
const MAX_UPLOAD_MP3_BYTES = 15 * 1024 * 1024; // Accept up to 15 MB input and compress automatically
const KEEP_RAW_MP3_BYTES = 1.2 * 1024 * 1024; // Keep small MP3s untouched (already compact & fast)
const TARGET_SAMPLE_RATE = 16000; // Clean voice/music clarity at compact size
const MAX_COMPRESSED_SECONDS = 45; // Trims oversized tracks with smooth fade-out so links load fast

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function encodeMonoWavDataUrl(buffer: AudioBuffer): string {
  const numSamples = buffer.length;
  const dataSize = numSamples * 2; // 16-bit mono PCM
  const arrayBuffer = new ArrayBuffer(44 + dataSize);
  const view = new DataView(arrayBuffer);

  const writeStr = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  };

  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + dataSize, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true); // PCM chunk size
  view.setUint16(20, 1, true); // PCM format
  view.setUint16(22, 1, true); // Mono
  view.setUint32(24, buffer.sampleRate, true);
  view.setUint32(28, buffer.sampleRate * 2, true); // Byte rate
  view.setUint16(32, 2, true); // Block align
  view.setUint16(34, 16, true); // Bits per sample
  writeStr(36, 'data');
  view.setUint32(40, dataSize, true);

  const channelData = buffer.getChannelData(0);
  let offset = 44;
  for (let i = 0; i < numSamples; i++) {
    const sample = Math.max(-1, Math.min(1, channelData[i]));
    view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7fff, true);
    offset += 2;
  }

  // Convert ArrayBuffer to base64 in chunks to avoid call-stack limits
  const bytes = new Uint8Array(arrayBuffer);
  let binary = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return `data:audio/wav;base64,${btoa(binary)}`;
}

async function compressAudioForFastLoad(file: File): Promise<{ dataUrl: string; sizeLabel: string }> {
  // Small MP3s are already smaller than PCM WAV — keep them directly
  if (file.size <= KEEP_RAW_MP3_BYTES) {
    const dataUrl = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ''));
      reader.onerror = () => reject(new Error('Failed to read audio file'));
      reader.readAsDataURL(file);
    });
    return { dataUrl, sizeLabel: formatBytes(file.size) };
  }

  // Larger files: decode & downsample to mono 16 kHz (capped at 45s with smooth fade-out)
  // WAV plays natively in 100% of browsers (Chrome, Safari/iOS, Firefox, Edge).
  const rawBuffer = await file.arrayBuffer();
  const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  const decodeCtx = new AudioCtx();
  let decoded: AudioBuffer;
  try {
    decoded = await decodeCtx.decodeAudioData(rawBuffer.slice(0));
  } finally {
    decodeCtx.close().catch(() => {});
  }

  const durationSec = Math.min(decoded.duration, MAX_COMPRESSED_SECONDS);
  const frameCount = Math.max(1, Math.floor(durationSec * TARGET_SAMPLE_RATE));
  const offline = new OfflineAudioContext(1, frameCount, TARGET_SAMPLE_RATE);

  const src = offline.createBufferSource();
  src.buffer = decoded;

  // Apply gentle 1.5s fade-out if track was trimmed
  const gain = offline.createGain();
  gain.gain.setValueAtTime(1, 0);
  if (decoded.duration > MAX_COMPRESSED_SECONDS && durationSec > 2) {
    gain.gain.setValueAtTime(1, durationSec - 1.5);
    gain.gain.linearRampToValueAtTime(0, durationSec);
  }

  src.connect(gain);
  gain.connect(offline.destination);
  src.start(0);

  const rendered = await offline.startRendering();
  const dataUrl = encodeMonoWavDataUrl(rendered);
  const approxBytes = Math.round((dataUrl.length * 3) / 4);
  return {
    dataUrl,
    sizeLabel: `${formatBytes(approxBytes)} (compressed from ${formatBytes(file.size)})`,
  };
}

function sanitizeAudioSource(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('data:audio/')) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    if (
      (parsed.protocol === 'https:' || parsed.protocol === 'http:') &&
      /\.(mp3|wav|m4a|ogg)(\?|$)/i.test(parsed.pathname + parsed.search)
    ) {
      return parsed.toString();
    }
  } catch {
    // invalid URL
  }
  return '';
}

const HANDWRITTEN_FAQS = [
  {
    q: 'How can I use this to say sorry to my girlfriend?',
    a: 'Write a sincere apology in your own handwriting, attach a song that means something to both of you, and send the private link. It reveals slowly so your words arrive softly.',
  },
  {
    q: 'What creative notes do couples write here?',
    a: 'Couples use it for making up after a disagreement, late night love notes, long distance reminders, morning birthday messages, anniversary letters, and quiet thank you notes.',
  },
  {
    q: 'Can I add a personal song to the card?',
    a: 'Yes. Upload an MP3 file or paste a direct MP3 link. The music plays automatically as your handwriting fades in from top to bottom.',
  },
  {
    q: 'Does the card reveal work on any phone?',
    a: 'Yes. Recipients open your link in any mobile or desktop browser with no app or account needed.',
  },
  {
    q: 'Is the hand written card free to share?',
    a: 'Yes. Creating your card is free. Watch one short sponsor clip per card draft to unlock and generate your private share link.',
  },
  {
    q: 'Can I keep the note private between us?',
    a: 'Yes. Shared note links are marked noindex so search engines never list your personal message.',
  },
];

const COUPLE_IDEAS = [
  {
    title: 'A softer way to say sorry',
    text: 'When a plain text feels too cold, send your real handwriting with a song she loves.',
  },
  {
    title: 'Long distance mornings',
    text: 'Leave a quiet note before sleep so she wakes up to your words and music.',
  },
  {
    title: 'Anniversaries and small promises',
    text: 'Turn a favorite memory, inside joke, or simple promise into a note she can revisit.',
  },
  {
    title: 'Birthday and holiday surprises',
    text: 'Share a personal hand written link straight on WhatsApp with no app needed.',
  },
];

const SHORT_STARTERS = [
  'I am truly sorry for earlier. I listened, I care about your heart, and I love you.',
  'No matter how far apart we are tonight, you are still my favorite thought before sleep.',
  'Thank you for staying patient with me. I promise to keep showing up for you every day.',
];

export default function ChristmasHandwritten() {
  const [searchParams] = useSearchParams();
  const sharedSlug = (searchParams.get('c') || '').trim();

  useDocumentMetadata({
    title: 'Hand Written Card for Couples & Sorry Notes | PreciousWishes',
    description:
      'Write a heartfelt hand written card to say sorry to your girlfriend or send a romantic love note with your own MP3 song. Share privately on WhatsApp.',
    keywords:
      'hand written card online, sorry card for girlfriend, romantic love letter link, thoughtful apology note for her, couple greeting card with music, long distance love note, handwritten note whatsapp, preciouswishes',
    canonicalUrl: 'https://preciouswishes.com/christmas/handwritten',
    noindex: Boolean(sharedSlug),
    structuredData: sharedSlug
      ? undefined
      : [
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: HANDWRITTEN_FAQS.map((item) => ({
              '@type': 'Question',
              name: item.q,
              acceptedAnswer: {
                '@type': 'Answer',
                text: item.a,
              },
            })),
          },
        ],
  });

  // Shared card viewer state
  const [loadingShared, setLoadingShared] = useState<boolean>(Boolean(sharedSlug));
  const [sharedImageUrl, setSharedImageUrl] = useState<string>('');
  const [sharedAudioSrc, setSharedAudioSrc] = useState<string>('');
  const [sharedError, setSharedError] = useState<string>('');
  const [revealed, setRevealed] = useState<boolean>(false);
  const [imageReady, setImageReady] = useState<boolean>(false);
  const [audioReady, setAudioReady] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isZoomed, setIsZoomed] = useState<boolean>(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const startedRef = useRef<boolean>(false);

  // Drawing canvas state (fixed logical size 1000 x 1250)
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const inkLayerRef = useRef<HTMLCanvasElement | null>(null);
  const strokesRef = useRef<Stroke[]>([]);
  const activeStrokeRef = useRef<Stroke | null>(null);
  const [hasInk, setHasInk] = useState<boolean>(false);
  const [inkColor, setInkColor] = useState<string>(INK_COLORS[0].value);
  const [penSize, setPenSize] = useState<number>(PEN_SIZES[1].value);
  const [isErasing, setIsErasing] = useState<boolean>(false);
  const [eraserCursor, setEraserCursor] = useState<{ x: number; y: number; size: number } | null>(null);

  // Canvas panning state (two-finger drag on touch, right-click drag on PC)
  const [pan, setPan] = useState<StrokePoint>({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState<boolean>(false);
  const activePointersRef = useRef<Map<number, StrokePoint>>(new Map());
  const isRightPanningRef = useRef<boolean>(false);
  const lastPanPointRef = useRef<StrokePoint | null>(null);

  // Optional custom MP3 track (upload .mp3 with automatic compression OR paste direct .mp3 URL)
  const mp3InputRef = useRef<HTMLInputElement | null>(null);
  const [audioDataOrUrl, setAudioDataOrUrl] = useState<string>('');
  const [audioFileLabel, setAudioFileLabel] = useState<string>('');
  const [compressingAudio, setCompressingAudio] = useState<boolean>(false);
  const [mp3UrlInput, setMp3UrlInput] = useState<string>('');

  // Sharing state
  const [saving, setSaving] = useState<boolean>(false);
  const [shareUrl, setShareUrl] = useState<string>('');
  const [shareError, setShareError] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);

  // Rewarded ad unlock state (persisted per draftId so users watch only once per card)
  const [draftId] = useState<string>(() => getOrCreateDraftId());
  const [isUnlocked, setIsUnlocked] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return window.localStorage.getItem(hwUnlockKey(getOrCreateDraftId())) === '1';
    } catch {
      return false;
    }
  });
  const [rewardModalOpen, setRewardModalOpen] = useState<boolean>(false);
  const [pendingPublish, setPendingPublish] = useState<boolean>(false);

  // Fetch card metadata + image + audio URL, then preload & decode image before starting reveal
  useEffect(() => {
    if (!sharedSlug) {
      setLoadingShared(false);
      setSharedImageUrl('');
      setSharedAudioSrc('');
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
            ? sanitizeAudioSource(record.payload.trackUrl)
            : '';

        if (imgUrl && imgUrl.startsWith('data:image/')) {
          setSharedImageUrl(imgUrl);
          setSharedAudioSrc(rawTrack);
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

  // Wait for audio to buffer enough to play smoothly with fast safety timeout
  useEffect(() => {
    if (!sharedSlug || !sharedAudioSrc || loadingShared) return;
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
  }, [sharedSlug, sharedAudioSrc, loadingShared]);

  // Start audio playback AND 8s top-to-bottom fade-in on the exact same frame once ready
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
      if (audio && sharedAudioSrc) {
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
  }, [sharedSlug, sharedImageUrl, sharedAudioSrc, loadingShared, imageReady, audioReady]);

  // Draw the entire fixed 1000x1250 stationery sheet cleanly
  const redrawCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);

    // Warm cream cotton stationery background
    ctx.fillStyle = CARD_BG;
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    // Subtle hairline stationery border
    ctx.strokeStyle = 'rgba(154, 110, 40, 0.28)';
    ctx.lineWidth = 2;
    ctx.strokeRect(24, 24, CANVAS_WIDTH - 48, CANVAS_HEIGHT - 48);

    // Subtle ruled writing lines
    ctx.strokeStyle = 'rgba(120, 108, 92, 0.14)';
    ctx.lineWidth = 1.5;
    for (let y = 130; y < CANVAS_HEIGHT - 60; y += 72) {
      ctx.beginPath();
      ctx.moveTo(56, y);
      ctx.lineTo(CANVAS_WIDTH - 56, y);
      ctx.stroke();
    }

    // Draw all strokes onto an offscreen ink layer so erasing never wipes ruled lines or borders
    let inkLayer = inkLayerRef.current;
    if (!inkLayer) {
      inkLayer = document.createElement('canvas');
      inkLayer.width = CANVAS_WIDTH;
      inkLayer.height = CANVAS_HEIGHT;
      inkLayerRef.current = inkLayer;
    }
    const inkCtx = inkLayer.getContext('2d');
    if (inkCtx) {
      inkCtx.save();
      inkCtx.setTransform(1, 0, 0, 1, 0, 0);
      inkCtx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
      inkCtx.lineCap = 'round';
      inkCtx.lineJoin = 'round';

      const allStrokes = activeStrokeRef.current
        ? [...strokesRef.current, activeStrokeRef.current]
        : strokesRef.current;

      for (const stroke of allStrokes) {
        if (stroke.points.length === 0) continue;
        inkCtx.globalCompositeOperation = stroke.isEraser ? 'destination-out' : 'source-over';
        inkCtx.strokeStyle = stroke.isEraser ? '#000000' : stroke.color;
        inkCtx.fillStyle = stroke.isEraser ? '#000000' : stroke.color;
        inkCtx.lineWidth = stroke.size;

        if (stroke.points.length === 1) {
          const pt = stroke.points[0];
          inkCtx.beginPath();
          inkCtx.arc(pt.x, pt.y, stroke.size / 2, 0, Math.PI * 2);
          inkCtx.fill();
          continue;
        }

        inkCtx.beginPath();
        inkCtx.moveTo(stroke.points[0].x, stroke.points[0].y);
        for (let i = 1; i < stroke.points.length - 1; i++) {
          const midX = (stroke.points[i].x + stroke.points[i + 1].x) / 2;
          const midY = (stroke.points[i].y + stroke.points[i + 1].y) / 2;
          inkCtx.quadraticCurveTo(stroke.points[i].x, stroke.points[i].y, midX, midY);
        }
        const last = stroke.points[stroke.points.length - 1];
        inkCtx.lineTo(last.x, last.y);
        inkCtx.stroke();
      }

      inkCtx.restore();
      ctx.drawImage(inkLayer, 0, 0);
    }

    ctx.restore();
  }, []);

  // Initialize fixed 1000x1250 buffer once (never cropped or wiped on window resize)
  useEffect(() => {
    if (sharedSlug) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (canvas.width !== CANVAS_WIDTH || canvas.height !== CANVAS_HEIGHT) {
      canvas.width = CANVAS_WIDTH;
      canvas.height = CANVAS_HEIGHT;
    }
    redrawCanvas();
  }, [sharedSlug, redrawCanvas]);

  // Map pointer coordinates accurately from display size onto fixed 1000x1250 logical canvas
  const getPoint = (e: React.PointerEvent<HTMLCanvasElement>): StrokePoint => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: (e.clientX - rect.left) * (CANVAS_WIDTH / rect.width),
      y: (e.clientY - rect.top) * (CANVAS_HEIGHT / rect.height),
    };
  };

  const getMidpoint = (pointers: Map<number, StrokePoint>): StrokePoint => {
    let sx = 0;
    let sy = 0;
    let count = 0;
    pointers.forEach((pt) => {
      sx += pt.x;
      sy += pt.y;
      count += 1;
    });
    return { x: sx / Math.max(count, 1), y: sy / Math.max(count, 1) };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);

    // Right-click drag on PC -> pan canvas
    if (e.pointerType === 'mouse' && e.button === 2) {
      isRightPanningRef.current = true;
      lastPanPointRef.current = { x: e.clientX, y: e.clientY };
      setIsPanning(true);
      return;
    }

    // Track touch pointers for two-finger panning
    if (e.pointerType === 'touch') {
      activePointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (activePointersRef.current.size >= 2) {
        // Cancel any accidental single-finger stroke when second finger lands
        if (activeStrokeRef.current) {
          activeStrokeRef.current = null;
          setHasInk(strokesRef.current.length > 0);
          redrawCanvas();
        }
        lastPanPointRef.current = getMidpoint(activePointersRef.current);
        setIsPanning(true);
        return;
      }
    }

    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (isErasing && strokesRef.current.length === 0) return;
    activeStrokeRef.current = {
      color: inkColor,
      size: isErasing ? Math.round(penSize * 5) : penSize,
      points: [getPoint(e)],
      ...(isErasing ? { isEraser: true } : {}),
    };
    if (!isErasing) setHasInk(true);
    setShareUrl('');
    setShareError('');
    redrawCanvas();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (isErasing && !isPanning && canvasRef.current) {
      const rect = canvasRef.current.getBoundingClientRect();
      const scaledSize = Math.round(penSize * 5) * (rect.width / CANVAS_WIDTH);
      setEraserCursor({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        size: scaledSize,
      });
    } else if (eraserCursor) {
      setEraserCursor(null);
    }

    // PC right-click drag pan
    if (isRightPanningRef.current && lastPanPointRef.current) {
      const dx = e.clientX - lastPanPointRef.current.x;
      const dy = e.clientY - lastPanPointRef.current.y;
      lastPanPointRef.current = { x: e.clientX, y: e.clientY };
      setPan((prev) => ({ x: prev.x + dx, y: prev.y + dy }));
      return;
    }

    // Touch two-finger pan
    if (e.pointerType === 'touch' && activePointersRef.current.has(e.pointerId)) {
      activePointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (activePointersRef.current.size >= 2) {
        const mid = getMidpoint(activePointersRef.current);
        if (lastPanPointRef.current) {
          const dx = mid.x - lastPanPointRef.current.x;
          const dy = mid.y - lastPanPointRef.current.y;
          setPan((prev) => ({ x: prev.x + dx, y: prev.y + dy }));
        }
        lastPanPointRef.current = mid;
        return;
      }
    }

    if (!activeStrokeRef.current) return;
    activeStrokeRef.current.points.push(getPoint(e));
    redrawCanvas();
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore if already released
    }

    if (isRightPanningRef.current && (e.button === 2 || e.pointerType === 'mouse')) {
      isRightPanningRef.current = false;
      lastPanPointRef.current = null;
      setIsPanning(false);
      return;
    }

    if (e.pointerType === 'touch') {
      activePointersRef.current.delete(e.pointerId);
      if (activePointersRef.current.size < 2) {
        lastPanPointRef.current = null;
        setIsPanning(false);
      }
    }

    if (!activeStrokeRef.current) return;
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

  const handleMp3FileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    const isAudio =
      file.type.startsWith('audio/') || /\.(mp3|wav|m4a|ogg)$/i.test(file.name);
    if (!isAudio) {
      setShareError('Please choose an MP3 audio file.');
      return;
    }
    if (file.size > MAX_UPLOAD_MP3_BYTES) {
      setShareError('Please choose an audio file under 15 MB.');
      return;
    }

    setCompressingAudio(true);
    setShareError('');
    setShareUrl('');

    try {
      const { dataUrl, sizeLabel } = await compressAudioForFastLoad(file);
      setAudioDataOrUrl(dataUrl);
      setAudioFileLabel(`${file.name} • ${sizeLabel}`);
      setMp3UrlInput('');
    } catch {
      setShareError('Could not process that audio file. Please try another MP3.');
    } finally {
      setCompressingAudio(false);
    }
  };

  const handleClearAudio = () => {
    setAudioDataOrUrl('');
    setAudioFileLabel('');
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

  const handleCreateShareLink = async (bypassLocalCheck = false) => {
    if (!hasInk || !canvasRef.current) return;

    let finalTrack = audioDataOrUrl;
    if (!finalTrack && mp3UrlInput.trim()) {
      finalTrack = sanitizeAudioSource(mp3UrlInput);
      if (!finalTrack) {
        setShareError('Please enter a valid direct .mp3 URL, or upload an MP3 file.');
        return;
      }
    }

    if (!bypassLocalCheck && !isUnlocked) {
      setPendingPublish(true);
      setRewardModalOpen(true);
      return;
    }

    setSaving(true);
    setShareError('');

    try {
      // Export compact WebP image of the full fixed 1000x1250 canvas
      let imageDataUrl = canvasRef.current.toDataURL('image/webp', 0.76);
      if (!imageDataUrl.startsWith('data:image/webp')) {
        imageDataUrl = canvasRef.current.toDataURL('image/jpeg', 0.76);
      }

      const payload: Record<string, string> = {
        mode: 'handwritten',
        imageDataUrl,
        draftId,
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
        draftId,
        featureKey: 'handwritten_card',
        payload,
      });

      if (result.errorCode === 'UNLOCK_REQUIRED') {
        try {
          window.localStorage.removeItem(hwUnlockKey(draftId));
        } catch {}
        setIsUnlocked(false);
        setPendingPublish(true);
        setRewardModalOpen(true);
        return;
      }

      if (!result.savedRemotely) {
        setShareError('Could not save your hand written card to the server. Please try again.');
        return;
      }

      trackCustomEvent('card_created', { path: '/christmas/handwritten', cardId: result.slug, channel: 'handwritten' });

      const baseOrigin = window.location.origin;
      setShareUrl(`${baseOrigin}/christmas/handwritten?c=${encodeURIComponent(result.slug)}`);
    } catch {
      setShareError('Could not generate share link. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleRewardUnlocked = (unlockedDraftId: string) => {
    try {
      window.localStorage.setItem(hwUnlockKey(unlockedDraftId), '1');
    } catch {}
    setIsUnlocked(true);
    if (pendingPublish) {
      setPendingPublish(false);
      void handleCreateShareLink(true);
    }
  };

  const handleCopy = () => {
    if (!shareUrl) return;
    navigator.clipboard.writeText(shareUrl).catch(() => {});
    trackCustomEvent('card_shared', { path: '/christmas/handwritten', channel: 'copy' });
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const handleWhatsAppShare = () => {
    if (!shareUrl) return;
    trackCustomEvent('card_shared', { path: '/christmas/handwritten', channel: 'whatsapp' });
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
        <div className="flex items-center gap-2">
          <span className="font-serif font-bold text-sm sm:text-base text-[#F5E8C7]">
            Hand Written Card
          </span>
          {!sharedSlug && (
            <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider border border-[#C5A467]/40 bg-[#C5A467]/15 text-[#F5E8C7]">
              {isUnlocked ? 'Unlocked' : 'Free • Short Ad'}
            </span>
          )}
        </div>
        <div className="w-24 sm:w-28 flex justify-end gap-1.5">
          {sharedSlug && sharedImageUrl && !sharedError && (
            <button
              type="button"
              onClick={() => setIsZoomed((z) => !z)}
              aria-label={isZoomed ? 'Fit entire card' : 'Zoom and pan card'}
              title={isZoomed ? 'Fit entire card' : 'Zoom and pan'}
              className="p-1.5 rounded-lg bg-stone-800 border border-stone-700 text-[#F5E8C7] hover:text-white transition cursor-pointer"
            >
              {isZoomed ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
            </button>
          )}
          {sharedSlug && sharedAudioSrc && (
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

      <main className="relative z-10 flex-1 w-full max-w-3xl mx-auto px-4 py-6 sm:py-8 flex flex-col items-center justify-center gap-4">
        {sharedSlug ? (
          /* SHARED VIEW MODE — Full fixed card, scrollable/pannable, audio + 8s reveal synced */
          <div className="w-full space-y-4 text-center">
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
                {sharedAudioSrc && (
                  <audio ref={audioRef} src={sharedAudioSrc} preload="auto" loop playsInline className="hidden" />
                )}

                <p className="text-[11px] text-stone-400">
                  {isZoomed
                    ? 'Scroll or drag to read every part of the note.'
                    : 'Tap the expand icon in the top-right to zoom and pan.'}
                </p>

                {/* Scrollable/pannable frame showing 100% of the fixed 1000x1250 writing sheet */}
                <div className="relative w-full max-h-[74dvh] overflow-auto rounded-2xl border-2 border-[#C5A467]/60 shadow-2xl bg-[#FCF8EF] touch-pan-x touch-pan-y">
                  {(!imageReady || !audioReady) && (
                    <div className="sticky top-0 inset-x-0 z-10 min-h-[320px] flex items-center justify-center bg-[#FCF8EF] text-xs font-medium text-stone-500">
                      Preparing your card...
                    </div>
                  )}
                  <img
                    src={sharedImageUrl}
                    alt="Hand written card"
                    decoding="sync"
                    fetchPriority="high"
                    className={`block h-auto mx-auto will-change-[clip-path,opacity] ${
                      isZoomed ? 'w-[1000px] max-w-none' : 'w-full max-w-[640px]'
                    }`}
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
          /* WRITING CANVAS MODE ONLY (Fixed 1000 x 1250 portrait stationery) */
          <>
            <p className="text-xs sm:text-sm text-stone-300 text-center">
              Write on the full card below, optionally attach an MP3 track, then share.
            </p>

            {/* Clean Drawing Toolbar */}
            <div className="w-full flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 rounded-2xl bg-stone-900/85 border border-stone-800">
              {/* Ink Swatches + Eraser */}
              <div className="flex items-center gap-2">
                {INK_COLORS.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      setInkColor(c.value);
                      setIsErasing(false);
                    }}
                    aria-label={c.label}
                    title={c.label}
                    className={`w-7 h-7 rounded-full cursor-pointer transition border-2 ${
                      !isErasing && inkColor === c.value ? 'border-amber-300 scale-110' : 'border-stone-600'
                    }`}
                    style={{ backgroundColor: c.value }}
                  />
                ))}
                <button
                  type="button"
                  onClick={() => setIsErasing((prev) => !prev)}
                  aria-pressed={isErasing}
                  aria-label="Eraser"
                  title="Eraser (keeps ruled lines intact)"
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold transition cursor-pointer border ${
                    isErasing
                      ? 'bg-amber-400 text-stone-950 border-amber-300'
                      : 'bg-stone-800 text-stone-200 border-stone-700 hover:text-white'
                  }`}
                >
                  <Eraser size={13} />
                  <span>Eraser</span>
                </button>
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
                  <span>Clear</span>
                </button>
              </div>
            </div>

            {/* Pan hint + optional reset */}
            <div className="flex items-center justify-center gap-3 text-[11px] text-stone-400">
              <span>Move canvas: two fingers on mobile • right-click &amp; drag on PC</span>
              {(pan.x !== 0 || pan.y !== 0) && (
                <button
                  type="button"
                  onClick={() => setPan({ x: 0, y: 0 })}
                  className="text-amber-300 hover:text-amber-200 underline underline-offset-2 cursor-pointer"
                >
                  Center
                </button>
              )}
            </div>

            {/* Fixed 1000 x 1250 Portrait Writing Sheet (movable with two fingers or right-click drag) */}
            <div className="w-full max-w-[560px] mx-auto rounded-2xl overflow-hidden border-2 border-[#C5A467]/50 shadow-2xl bg-stone-950/60">
              <div
                className="relative w-full will-change-transform"
                style={{ transform: `translate3d(${pan.x}px, ${pan.y}px, 0)` }}
              >
                <canvas
                  ref={canvasRef}
                  width={CANVAS_WIDTH}
                  height={CANVAS_HEIGHT}
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  onPointerCancel={handlePointerUp}
                  onPointerLeave={() => setEraserCursor(null)}
                  onContextMenu={(e) => e.preventDefault()}
                  className={`w-full h-auto block touch-none bg-[#FCF8EF] ${
                    isPanning ? 'cursor-grabbing' : isErasing ? 'cursor-none' : 'cursor-crosshair'
                  }`}
                />
                {isErasing && !isPanning && eraserCursor && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute rounded-full border border-stone-900/80 bg-white/30 shadow-[0_0_0_1px_rgba(255,255,255,0.7)]"
                    style={{
                      width: `${eraserCursor.size}px`,
                      height: `${eraserCursor.size}px`,
                      left: `${eraserCursor.x}px`,
                      top: `${eraserCursor.y}px`,
                      transform: 'translate(-50%, -50%)',
                    }}
                  />
                )}
              </div>
            </div>

            {/* Optional Custom MP3 Track (automatically compresses large files for fast loading) */}
            <div className="w-full flex flex-wrap items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-stone-900/85 border border-stone-800">
              <Music size={15} className="text-[#F5E8C7] shrink-0" />
              <input
                ref={mp3InputRef}
                type="file"
                accept=".mp3,audio/mpeg,audio/mp3,audio/*"
                onChange={handleMp3FileChange}
                className="hidden"
              />

              {compressingAudio ? (
                <span className="flex-1 text-xs text-[#F5E8C7]">
                  Compressing audio for fast playback...
                </span>
              ) : audioFileLabel ? (
                <div className="flex-1 flex items-center justify-between gap-2 text-xs text-stone-100">
                  <span className="truncate">{audioFileLabel}</span>
                  <button
                    type="button"
                    onClick={handleClearAudio}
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
                onClick={() => handleCreateShareLink(false)}
                disabled={!hasInk || saving || compressingAudio}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-red-700 via-rose-700 to-amber-600 hover:from-red-600 hover:to-amber-500 text-white text-xs font-bold uppercase tracking-wider shadow-lg transition disabled:opacity-45 cursor-pointer"
              >
                <Share2 size={14} />
                <span>
                  {saving
                    ? 'Creating Link...'
                    : isUnlocked
                    ? 'Create Share Link'
                    : 'Unlock & Create Share Link'}
                </span>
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

      {!sharedSlug && (
        <section className="relative z-10 w-full max-w-3xl mx-auto px-4 pb-16 pt-6 space-y-10 text-stone-200">
          <div className="space-y-4 text-center">
            <h1 className="font-serif text-2xl sm:text-3xl font-light text-[#FCF8EF]">
              Hand Written Card for Couples &amp; Thoughtful Apologies
            </h1>
            <p className="text-sm text-stone-400 max-w-xl mx-auto leading-relaxed">
              Say sorry to your girlfriend, write a late night love note, or share a quiet promise in your own handwriting with a song that fits the moment.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {COUPLE_IDEAS.map((idea) => (
              <div
                key={idea.title}
                className="rounded-2xl border border-stone-800 bg-stone-900/60 p-5 space-y-1.5"
              >
                <h2 className="font-serif text-lg text-[#F5E8C7]">{idea.title}</h2>
                <p className="text-xs text-stone-400 leading-relaxed">{idea.text}</p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-stone-800 bg-stone-900/60 p-6 space-y-3">
            <h2 className="font-serif text-xl text-[#FCF8EF]">Short words to start with</h2>
            <div className="space-y-2.5 text-xs text-stone-300 leading-relaxed">
              {SHORT_STARTERS.map((line) => (
                <p key={line} className="rounded-xl bg-stone-950/60 border border-stone-800/80 px-4 py-3">
                  {line}
                </p>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-stone-800 bg-stone-900/60 p-6 space-y-5">
            <h2 className="font-serif text-xl text-[#FCF8EF]">Frequently Asked Questions</h2>
            <div className="divide-y divide-stone-800/80">
              {HANDWRITTEN_FAQS.map((item) => (
                <div key={item.q} className="py-3.5 first:pt-0 last:pb-0 space-y-1">
                  <h3 className="text-sm font-medium text-[#F5E8C7]">{item.q}</h3>
                  <p className="text-xs text-stone-400 leading-relaxed">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {!sharedSlug && (
        <RewardedAdModal
          isOpen={rewardModalOpen}
          draftId={draftId}
          featureKey="handwritten_card"
          onClose={() => {
            setRewardModalOpen(false);
            setPendingPublish(false);
          }}
          onUnlocked={handleRewardUnlocked}
        />
      )}
    </div>
  );
}
