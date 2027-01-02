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
import RewardedAdModal from '../components/RewardedAdModal';
import {
  MIDNIGHT_SKETCH_ID,
  MIDNIGHT_SKETCH_TITLE,
  MidnightSketchThumbnail,
  getMidnightSketchDataUrl,
} from '../components/doodles/MidnightSketchDoodle';

const DOODLE_DRAFT_KEY = 'pw_doodle_draft_id';
const doodleUnlockKey = (draftId: string) => `pw_doodle_unlocked_${draftId}`;

function getOrCreateDraftId(): string {
  if (typeof window === 'undefined') return 'doodle_ssr';
  try {
    const existing = window.sessionStorage.getItem(DOODLE_DRAFT_KEY);
    if (existing && existing.length >= 8) return existing;
    const generated =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? `doodle_${crypto.randomUUID()}`
        : `doodle_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
    window.sessionStorage.setItem(DOODLE_DRAFT_KEY, generated);
    return generated;
  } catch {
    return `doodle_${Date.now()}`;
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
  { id: 'charcoal', label: 'Charcoal', value: '#1C1917' },
  { id: 'coral', label: 'Coral Pink', value: '#E11D48' },
  { id: 'amber', label: 'Sunny Amber', value: '#D97706' },
  { id: 'sky', label: 'Sky Blue', value: '#0284C7' },
  { id: 'meadow', label: 'Meadow Green', value: '#059669' },
  { id: 'berry', label: 'Berry Purple', value: '#7C3AED' },
] as const;

const PEN_SIZES = [
  { id: 'thin', label: 'Thin', value: 3 },
  { id: 'medium', label: 'Medium', value: 6 },
  { id: 'bold', label: 'Bold', value: 11 },
] as const;

// Fixed logical sketchbook dimensions so every phone, tablet & desktop matches
const CANVAS_WIDTH = 1000;
const CANVAS_HEIGHT = 1250;
const CARD_BG = '#FFFDF9';

// Audio compression limits for fast loading & universal browser playback
const MAX_UPLOAD_MP3_BYTES = 15 * 1024 * 1024;
const KEEP_RAW_MP3_BYTES = 1.2 * 1024 * 1024;
const TARGET_SAMPLE_RATE = 16000;
const MAX_COMPRESSED_SECONDS = 45;

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function encodeMonoWavDataUrl(buffer: AudioBuffer): string {
  const numSamples = buffer.length;
  const dataSize = numSamples * 2;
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
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, buffer.sampleRate, true);
  view.setUint32(28, buffer.sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, 'data');
  view.setUint32(40, dataSize, true);

  const channelData = buffer.getChannelData(0);
  let offset = 44;
  for (let i = 0; i < numSamples; i++) {
    const sample = Math.max(-1, Math.min(1, channelData[i]));
    view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7fff, true);
    offset += 2;
  }

  const bytes = new Uint8Array(arrayBuffer);
  let binary = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return `data:audio/wav;base64,${btoa(binary)}`;
}

async function compressAudioForFastLoad(file: File): Promise<{ dataUrl: string; sizeLabel: string }> {
  if (file.size <= KEEP_RAW_MP3_BYTES) {
    const dataUrl = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ''));
      reader.onerror = () => reject(new Error('Failed to read audio file'));
      reader.readAsDataURL(file);
    });
    return { dataUrl, sizeLabel: formatBytes(file.size) };
  }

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

const DOODLE_FAQS = [
  {
    q: 'What can I draw and send with Doodles?',
    a: 'Sketch silly smiley faces, little hearts, flowers, inside jokes, quick apologies, or sweet love notes and send them as a cheerful private link.',
  },
  {
    q: 'Can I attach a song to my doodle?',
    a: 'Yes. Upload an MP3 file or paste a direct MP3 link. Your song plays as the doodle slowly reveals from top to bottom.',
  },
  {
    q: 'Does it work smoothly on phones and computers?',
    a: 'Yes. Draw with a finger, stylus, or mouse, and recipients open your doodle right inside any browser with no app or account needed.',
  },
  {
    q: 'Is Doodles free to share?',
    a: 'Yes. Drawing is free. Watch one short sponsor clip per doodle draft to unlock and generate your private share link.',
  },
  {
    q: 'Are shared doodle links private?',
    a: 'Yes. Shared doodle links carry noindex tags so search engines exclude your personal drawings.',
  },
];

const DOODLE_IDEAS = [
  {
    title: 'Sweet morning smiles',
    text: 'Sketch a tiny sun, coffee cup, or goofy heart so your favorite person wakes up smiling.',
  },
  {
    title: 'Soft little apologies',
    text: 'Say sorry with a cute drawing and a song that means something to both of you.',
  },
  {
    title: 'Inside jokes & giggles',
    text: 'Turn a silly memory or stick figure moment into a shareable surprise on WhatsApp.',
  },
  {
    title: 'Long distance hugs',
    text: 'Send a quick warm doodle across the miles whenever a plain text feels too small.',
  },
];

export default function Doodles() {
  const [searchParams] = useSearchParams();
  const sharedSlug = (searchParams.get('c') || '').trim();

  useDocumentMetadata({
    title: 'Send Cheerful Doodles to Loved Ones | PreciousWishes',
    description:
      'Draw cheerful doodles, cute sketches, and sweet notes for someone you love. Add an optional MP3 song and send a private reveal link on WhatsApp.',
    keywords:
      'send doodles online, cute doodle maker, draw a note for girlfriend, cheerful doodle card, love doodle link, drawing card with music, private doodle share, preciouswishes',
    canonicalUrl: 'https://preciouswishes.com/doodles',
    ogImage: 'https://preciouswishes.com/og-doodles.png',
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageType: 'image/png',
    ogImageAlt: 'Draw and send cheerful doodles with music on PreciousWishes',
    noindex: Boolean(sharedSlug),
    structuredData: sharedSlug
      ? undefined
      : [
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Home',
                item: 'https://preciouswishes.com/',
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: 'Doodles',
                item: 'https://preciouswishes.com/doodles',
              },
            ],
          },
          {
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            '@id': 'https://preciouswishes.com/doodles#webapp',
            name: 'PreciousWishes Doodles: Cheerful Drawing Card Maker',
            url: 'https://preciouswishes.com/doodles',
            image: 'https://preciouswishes.com/og-doodles.png',
            description:
              'Draw cheerful doodles, cute sketches, and sweet notes with an optional MP3 song, then share a private reveal link on WhatsApp after a short sponsor clip unlock.',
            applicationCategory: 'DesignApplication',
            operatingSystem: 'Web Browser',
            isAccessibleForFree: true,
            browserRequirements: 'Requires JavaScript. Requires HTML5 Canvas.',
            provider: {
              '@type': 'Organization',
              name: 'PreciousWishes',
              url: 'https://preciouswishes.com',
            },
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'USD',
              availability: 'https://schema.org/InStock',
              description:
                'Free to draw; private share link unlocked via a short sponsor clip per doodle draft.',
            },
          },
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: DOODLE_FAQS.map((item) => ({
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

  // Shared doodle viewer state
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
  const [inkColor, setInkColor] = useState<string>(INK_COLORS[1].value);
  const [penSize, setPenSize] = useState<number>(PEN_SIZES[1].value);
  const [isErasing, setIsErasing] = useState<boolean>(false);
  const [eraserCursor, setEraserCursor] = useState<{ x: number; y: number; size: number } | null>(null);
  const [selectedPreset, setSelectedPreset] = useState<string | null>(MIDNIGHT_SKETCH_ID);
  const presetImgRef = useRef<HTMLImageElement | null>(null);
  const [presetImgReady, setPresetImgReady] = useState<boolean>(false);

  // Canvas panning state (two-finger drag on touch, right-click drag on PC)
  const [pan, setPan] = useState<StrokePoint>({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState<boolean>(false);
  const activePointersRef = useRef<Map<number, StrokePoint>>(new Map());
  const isRightPanningRef = useRef<boolean>(false);
  const lastPanPointRef = useRef<StrokePoint | null>(null);

  // Optional custom MP3 track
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

  // Rewarded ad unlock state (persisted per draftId so users watch only once per doodle)
  const [draftId] = useState<string>(() => getOrCreateDraftId());
  const [isUnlocked, setIsUnlocked] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return window.localStorage.getItem(doodleUnlockKey(getOrCreateDraftId())) === '1';
    } catch {
      return false;
    }
  });
  const [rewardModalOpen, setRewardModalOpen] = useState<boolean>(false);
  const [pendingPublish, setPendingPublish] = useState<boolean>(false);

  // Fetch shared doodle metadata + image + audio, then pre-decode before reveal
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
          setSharedError('This doodle could not be found.');
        }
      })
      .catch(() => {
        if (!cancelled) setSharedError('Could not load this doodle.');
      })
      .finally(() => {
        if (!cancelled) setLoadingShared(false);
      });

    return () => {
      cancelled = true;
    };
  }, [sharedSlug]);

  // Wait for audio to buffer with a fast safety timeout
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

  // Sync audio playback with the 8s top-to-bottom doodle reveal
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

  // Preload the Midnight Sketch 2027 SVG sheet whenever selected
  useEffect(() => {
    if (sharedSlug) return;
    if (selectedPreset !== MIDNIGHT_SKETCH_ID) {
      presetImgRef.current = null;
      setPresetImgReady(false);
      return;
    }
    let cancelled = false;
    const img = new Image();
    img.onload = () => {
      if (cancelled) return;
      presetImgRef.current = img;
      setPresetImgReady(true);
    };
    img.src = getMidnightSketchDataUrl();
    return () => {
      cancelled = true;
    };
  }, [selectedPreset, sharedSlug]);

  // Draw the cheerful cream dot-grid sketchbook sheet (or selected Midnight Sketch SVG) + offscreen ink layer
  const redrawCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);

    if (selectedPreset === MIDNIGHT_SKETCH_ID && presetImgRef.current && presetImgReady) {
      ctx.drawImage(presetImgRef.current, 0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    } else {
      // Warm cheerful paper background
      ctx.fillStyle = CARD_BG;
      ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

      // Soft sunny rounded sketchbook frame
      ctx.strokeStyle = 'rgba(244, 114, 182, 0.28)';
      ctx.lineWidth = 4;
      ctx.strokeRect(20, 20, CANVAS_WIDTH - 40, CANVAS_HEIGHT - 40);

      // Gentle pastel dot grid so erasing never wipes the paper guide
      ctx.fillStyle = 'rgba(217, 119, 6, 0.16)';
      for (let y = 76; y < CANVAS_HEIGHT - 44; y += 52) {
        for (let x = 64; x < CANVAS_WIDTH - 44; x += 52) {
          ctx.beginPath();
          ctx.arc(x, y, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    // Offscreen ink layer so erasing cleanly restores dots and paper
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
  }, [selectedPreset, presetImgReady]);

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

    if (e.pointerType === 'mouse' && e.button === 2) {
      isRightPanningRef.current = true;
      lastPanPointRef.current = { x: e.clientX, y: e.clientY };
      setIsPanning(true);
      return;
    }

    if (e.pointerType === 'touch') {
      activePointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (activePointersRef.current.size >= 2) {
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

    if (isRightPanningRef.current && lastPanPointRef.current) {
      const dx = e.clientX - lastPanPointRef.current.x;
      const dy = e.clientY - lastPanPointRef.current.y;
      lastPanPointRef.current = { x: e.clientX, y: e.clientY };
      setPan((prev) => ({ x: prev.x + dx, y: prev.y + dy }));
      return;
    }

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
    const hasContent = hasInk || Boolean(selectedPreset);
    if (!hasContent || !canvasRef.current) return;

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
      let imageDataUrl = canvasRef.current.toDataURL('image/webp', 0.76);
      if (!imageDataUrl.startsWith('data:image/webp')) {
        imageDataUrl = canvasRef.current.toDataURL('image/jpeg', 0.76);
      }

      const isMidnightSketch = selectedPreset === MIDNIGHT_SKETCH_ID;
      const payload: Record<string, string> = {
        mode: 'doodles',
        imageDataUrl,
        draftId,
      };
      if (isMidnightSketch) {
        payload.doodleTitle = MIDNIGHT_SKETCH_TITLE;
      }
      if (finalTrack) {
        payload.trackUrl = finalTrack;
      }

      const result = await createShortCard({
        cardType: 'doodles',
        title: isMidnightSketch ? MIDNIGHT_SKETCH_TITLE : 'Doodle',
        message: isMidnightSketch
          ? 'Someone sent you the Midnight Sketch 2027 New Year doodle.'
          : 'Someone drew a cheerful doodle for you.',
        occasion: isMidnightSketch ? 'new-year' : 'doodles',
        themeId: isMidnightSketch ? MIDNIGHT_SKETCH_ID : 'doodles',
        draftId,
        featureKey: 'doodles',
        payload,
      });

      if (result.errorCode === 'UNLOCK_REQUIRED') {
        try {
          window.localStorage.removeItem(doodleUnlockKey(draftId));
        } catch {}
        setIsUnlocked(false);
        setPendingPublish(true);
        setRewardModalOpen(true);
        return;
      }

      if (!result.savedRemotely) {
        setShareError('Could not save your doodle right now. Please try again.');
        return;
      }

      trackCustomEvent('card_created', { path: '/doodles', cardId: result.slug, channel: 'doodles' });

      const baseOrigin = window.location.origin;
      setShareUrl(`${baseOrigin}/doodles?c=${encodeURIComponent(result.slug)}`);
    } catch {
      setShareError('Could not generate share link. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleRewardUnlocked = (unlockedDraftId: string) => {
    try {
      window.localStorage.setItem(doodleUnlockKey(unlockedDraftId), '1');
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
    trackCustomEvent('card_shared', { path: '/doodles', channel: 'copy' });
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const handleWhatsAppShare = () => {
    if (!shareUrl) return;
    trackCustomEvent('card_shared', { path: '/doodles', channel: 'whatsapp' });
    const text = `I drew you a doodle: ${shareUrl}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      className="min-h-[calc(100dvh-4rem)] flex flex-col text-stone-900 font-sans relative overflow-x-clip"
      style={{
        background:
          'radial-gradient(circle at 12% 18%, rgba(254, 243, 199, 0.85) 0%, transparent 45%), radial-gradient(circle at 88% 12%, rgba(255, 228, 230, 0.85) 0%, transparent 42%), radial-gradient(circle at 80% 82%, rgba(224, 242, 254, 0.78) 0%, transparent 46%), #FFFDF7',
      }}
    >
      {/* Clean Cheerful Header */}
      <header className="relative z-10 px-4 sm:px-6 py-3 bg-white/80 backdrop-blur-md border-b border-amber-200/70 flex items-center justify-between gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-700 hover:text-stone-950 transition min-h-[40px]"
        >
          <ChevronLeft size={16} />
          <span>Home</span>
        </Link>
        <div className="flex items-center gap-2">
          <span className="font-serif font-bold text-base sm:text-lg text-stone-900">
            Doodles
          </span>
          {!sharedSlug && (
            <span className="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border border-amber-300 bg-amber-100 text-amber-900">
              {isUnlocked ? 'Unlocked' : 'Free • Short Ad'}
            </span>
          )}
        </div>
        <div className="w-20 sm:w-24 flex justify-end gap-1.5">
          {sharedSlug && sharedImageUrl && !sharedError && (
            <button
              type="button"
              onClick={() => setIsZoomed((z) => !z)}
              aria-label={isZoomed ? 'Fit entire doodle' : 'Zoom and pan doodle'}
              title={isZoomed ? 'Fit entire doodle' : 'Zoom and pan'}
              className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded-xl bg-amber-100 border border-amber-200 text-stone-800 hover:bg-amber-200 transition cursor-pointer"
            >
              {isZoomed ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
            </button>
          )}
          {sharedSlug && sharedAudioSrc && (
            <button
              type="button"
              onClick={handleToggleMute}
              aria-label={isMuted ? 'Unmute track' : 'Mute track'}
              className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded-xl bg-amber-100 border border-amber-200 text-stone-800 hover:bg-amber-200 transition cursor-pointer"
            >
              {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
            </button>
          )}
        </div>
      </header>

      <main className="relative z-10 flex-1 w-full max-w-3xl mx-auto px-4 py-6 sm:py-8 flex flex-col items-center justify-center gap-4">
        {sharedSlug ? (
          /* SHARED VIEW MODE */
          <div className="w-full space-y-4 text-center">
            {loadingShared ? (
              <div className="py-20 text-sm font-medium text-stone-600">Opening your doodle...</div>
            ) : sharedError ? (
              <div className="p-8 rounded-3xl bg-white border border-rose-200 shadow-sm space-y-4">
                <p className="text-sm text-stone-700">{sharedError}</p>
                <Link
                  to="/doodles"
                  className="inline-flex items-center px-6 py-3 rounded-full bg-rose-500 hover:bg-rose-600 text-white text-xs font-bold transition shadow-sm"
                >
                  Draw a Doodle
                </Link>
              </div>
            ) : (
              <>
                {sharedAudioSrc && (
                  <audio ref={audioRef} src={sharedAudioSrc} preload="auto" loop playsInline className="hidden" />
                )}

                <p className="text-xs text-stone-600">
                  {isZoomed
                    ? 'Scroll or drag to view the whole doodle.'
                    : 'Tap the expand icon in the top-right to zoom and pan.'}
                </p>

                <div className="relative w-full max-h-[74dvh] overflow-auto rounded-3xl border-2 border-amber-200 shadow-xl bg-[#FFFDF9] touch-pan-x touch-pan-y">
                  {(!imageReady || !audioReady) && (
                    <div className="sticky top-0 inset-x-0 z-10 min-h-[320px] flex items-center justify-center bg-[#FFFDF9] text-xs font-medium text-stone-500">
                      Preparing your doodle...
                    </div>
                  )}
                  <img
                    src={sharedImageUrl}
                    alt="Doodle drawing"
                    decoding="sync"
                    fetchPriority="high"
                    className={`block h-auto mx-auto will-change-[clip-path,opacity] ${
                      isZoomed ? 'w-[1000px] max-w-none' : 'w-full max-w-[640px]'
                    }`}
                    style={{
                      clipPath: revealed ? 'inset(0 0 0% 0)' : 'inset(0 0 100% 0)',
                      opacity: revealed ? 1 : 0.12,
                      transition: 'clip-path 8000ms linear, opacity 2400ms ease-out',
                    }}
                  />
                </div>

                <div className="flex flex-col items-center gap-3 pt-1">
                  <Link
                    to="/doodles"
                    className="inline-flex items-center px-6 py-3 rounded-full bg-gradient-to-r from-amber-400 to-rose-400 hover:from-amber-300 hover:to-rose-300 text-stone-950 text-xs font-bold transition shadow-md"
                  >
                    Draw One Back
                  </Link>
                  <div className="text-center space-y-1.5">
                    <Link
                      to="/create"
                      className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#181615] hover:bg-[#2C2825] text-[#FAF7F2] text-xs font-semibold tracking-wide transition shadow-sm"
                    >
                      Make your own free card
                    </Link>
                    <p className="text-[11px] text-stone-500">
                      Free, no sign up, sent on WhatsApp.
                    </p>
                  </div>
                </div>
              </>
            )}
          </div>
        ) : (
          /* DOODLE CANVAS STUDIO */
          <>
            <div className="text-center space-y-1">
              <h1 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900">
                Draw a Cheerful Doodle
              </h1>
              <p className="text-xs sm:text-sm text-stone-600">
                Start with Midnight Sketch 2027 or a blank sheet, add your own note and share a private link.
              </p>
            </div>

            {/* Starter Sketch Picker (Midnight Sketch 2027 shown first during New Year) */}
            <div className="w-full grid grid-cols-2 gap-3 max-w-[560px]">
              <button
                type="button"
                onClick={() => {
                  setSelectedPreset(MIDNIGHT_SKETCH_ID);
                  setInkColor('#1B2542');
                  setShareUrl('');
                }}
                className={`flex items-center gap-3 p-2.5 rounded-2xl border text-left transition cursor-pointer bg-[#FFFDF5] ${
                  selectedPreset === MIDNIGHT_SKETCH_ID
                    ? 'border-[#1B2542] ring-1 ring-[#B8975A]'
                    : 'border-amber-200/80 hover:border-[#B8975A]'
                }`}
              >
                <MidnightSketchThumbnail className="w-12 h-14 shrink-0 border border-[#1B2542]/15 rounded-md" />
                <div className="min-w-0">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-[#B8975A]">
                    New Year 2027
                  </span>
                  <span className="block font-serif text-sm font-semibold text-[#1B2542] leading-snug">
                    {MIDNIGHT_SKETCH_TITLE}
                  </span>
                </div>
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedPreset(null);
                  setShareUrl('');
                }}
                className={`flex items-center gap-3 p-2.5 rounded-2xl border text-left transition cursor-pointer bg-[#FFFDF9] ${
                  selectedPreset === null
                    ? 'border-stone-900 ring-1 ring-amber-300'
                    : 'border-amber-200/80 hover:border-amber-400'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="w-12 h-14 shrink-0 rounded-md border border-amber-200 bg-[#FFFDF9] flex items-center justify-center text-[10px] font-mono text-stone-400"
                >
                  DOT
                </span>
                <div className="min-w-0">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-stone-500">
                    Classic
                  </span>
                  <span className="block font-serif text-sm font-semibold text-stone-900 leading-snug">
                    Blank Dot Grid
                  </span>
                </div>
              </button>
            </div>

            {/* Playful Simple Toolbar */}
            <div className="w-full flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-white/90 border border-amber-200/80 shadow-xs">
              {/* Color Swatches + Eraser */}
              <div className="flex flex-wrap items-center gap-2">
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
                    className={`w-8 h-8 rounded-full cursor-pointer transition border-2 ${
                      !isErasing && inkColor === c.value
                        ? 'border-stone-900 scale-110 ring-2 ring-amber-300'
                        : 'border-white shadow-xs hover:scale-105'
                    }`}
                    style={{ backgroundColor: c.value }}
                  />
                ))}
                <button
                  type="button"
                  onClick={() => setIsErasing((prev) => !prev)}
                  aria-pressed={isErasing}
                  aria-label="Eraser"
                  title="Eraser (keeps paper dots intact)"
                  className={`min-h-[36px] inline-flex items-center gap-1 px-3 py-1 rounded-xl text-xs font-semibold transition cursor-pointer border ${
                    isErasing
                      ? 'bg-amber-400 text-stone-950 border-amber-500 shadow-xs'
                      : 'bg-stone-100 text-stone-700 border-stone-200 hover:bg-stone-200'
                  }`}
                >
                  <Eraser size={14} />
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
                    className={`min-h-[36px] px-3 py-1 rounded-xl text-xs font-semibold transition cursor-pointer ${
                      penSize === p.value
                        ? 'bg-stone-900 text-white'
                        : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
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
                  className="min-h-[36px] inline-flex items-center gap-1 px-3 py-1 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-semibold disabled:opacity-40 cursor-pointer"
                >
                  <Undo2 size={14} />
                  <span>Undo</span>
                </button>
                <button
                  type="button"
                  onClick={handleClear}
                  disabled={!hasInk}
                  className="min-h-[36px] inline-flex items-center gap-1 px-3 py-1 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold disabled:opacity-40 cursor-pointer"
                >
                  <span>Clear</span>
                </button>
              </div>
            </div>

            {/* Pan hint */}
            <div className="flex items-center justify-center gap-3 text-[11px] text-stone-500">
              <span>Move canvas: two fingers on mobile • right-click &amp; drag on PC</span>
              {(pan.x !== 0 || pan.y !== 0) && (
                <button
                  type="button"
                  onClick={() => setPan({ x: 0, y: 0 })}
                  className="text-rose-600 font-semibold hover:text-rose-700 underline underline-offset-2 cursor-pointer"
                >
                  Center
                </button>
              )}
            </div>

            {/* Fixed 1000 x 1250 Cheerful Sketchbook Canvas */}
            <div className="w-full max-w-[560px] mx-auto rounded-3xl overflow-hidden border-2 border-amber-200 shadow-xl bg-amber-50/40">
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
                  className={`w-full h-auto block touch-none bg-[#FFFDF9] ${
                    isPanning ? 'cursor-grabbing' : isErasing ? 'cursor-none' : 'cursor-crosshair'
                  }`}
                />
                {isErasing && !isPanning && eraserCursor && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute rounded-full border-2 border-stone-800/80 bg-white/40 shadow-xs"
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

            {/* Optional Custom MP3 Track */}
            <div className="w-full flex flex-wrap items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white/90 border border-amber-200/80 shadow-xs">
              <Music size={15} className="text-rose-500 shrink-0" />
              <input
                ref={mp3InputRef}
                type="file"
                accept=".mp3,audio/mpeg,audio/mp3,audio/*"
                onChange={handleMp3FileChange}
                className="hidden"
              />

              {compressingAudio ? (
                <span className="flex-1 text-xs text-stone-700">
                  Compressing audio for fast playback...
                </span>
              ) : audioFileLabel ? (
                <div className="flex-1 flex items-center justify-between gap-2 text-xs text-stone-800">
                  <span className="truncate">{audioFileLabel}</span>
                  <button
                    type="button"
                    onClick={handleClearAudio}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 text-[11px] font-medium cursor-pointer shrink-0"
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
                    className="flex-1 min-w-[160px] bg-transparent text-xs text-stone-900 placeholder:text-stone-400 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => mp3InputRef.current?.click()}
                    className="min-h-[36px] px-3.5 py-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 border border-amber-200 text-amber-950 text-xs font-semibold transition cursor-pointer shrink-0"
                  >
                    Upload MP3
                  </button>
                </>
              )}
            </div>

            {shareError && (
              <p className="text-xs text-rose-600 font-medium text-center">{shareError}</p>
            )}

            {/* Primary Share Action */}
            {!shareUrl ? (
              <button
                type="button"
                onClick={() => handleCreateShareLink(false)}
                disabled={(!hasInk && !selectedPreset) || saving || compressingAudio}
                className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-amber-400 via-orange-400 to-rose-400 hover:from-amber-300 hover:to-rose-300 text-stone-950 text-xs font-extrabold uppercase tracking-wider shadow-lg transition disabled:opacity-45 cursor-pointer"
              >
                <Share2 size={15} />
                <span>
                  {saving
                    ? 'Creating Link...'
                    : isUnlocked
                    ? 'Create Share Link'
                    : 'Unlock & Create Share Link'}
                </span>
              </button>
            ) : (
              <div className="w-full p-4 rounded-2xl bg-white border border-amber-200 shadow-sm space-y-3">
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    readOnly
                    value={shareUrl}
                    className="flex-1 px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs text-stone-900 select-all"
                  />
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 text-xs font-bold cursor-pointer shrink-0"
                  >
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                <button
                  type="button"
                  onClick={handleWhatsAppShare}
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20ba5a] text-white text-xs font-bold transition cursor-pointer"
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
        <section className="relative z-10 w-full max-w-3xl mx-auto px-4 pb-16 pt-6 space-y-8 text-stone-800">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {DOODLE_IDEAS.map((idea) => (
              <div
                key={idea.title}
                className="rounded-2xl border border-amber-200/80 bg-white/85 p-5 space-y-1 shadow-2xs"
              >
                <h2 className="font-serif text-lg font-bold text-stone-900">{idea.title}</h2>
                <p className="text-xs text-stone-600 leading-relaxed">{idea.text}</p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-amber-200/80 bg-white/85 p-6 space-y-4 shadow-2xs">
            <h2 className="font-serif text-xl font-bold text-stone-900">Quick Questions</h2>
            <div className="divide-y divide-amber-100">
              {DOODLE_FAQS.map((item) => (
                <div key={item.q} className="py-3 first:pt-0 last:pb-0 space-y-1">
                  <h3 className="text-sm font-semibold text-stone-900">{item.q}</h3>
                  <p className="text-xs text-stone-600 leading-relaxed">{item.a}</p>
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
          featureKey="doodles"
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
