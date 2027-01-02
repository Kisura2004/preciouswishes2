import React, { useState, useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Music,
  Upload,
  Settings,
  Disc,
  Heart,
  Download,
  Trash2,
  ExternalLink,
  X,
  ZoomIn,
  ZoomOut,
  Palette,
  Image as ImageIcon,
  Check,
  Smile,
  Send
} from 'lucide-react';
import { CardDesign } from '../types';
import { RATIO_PROFILES, getFontFamilyClass } from '../constants';
import { globalSynth, MELODIES, SynthInstrument } from '../utils/audioSynth';
import EmojiImage from './EmojiImage';
import { compressImageBase64, buildTextStyle, getTextElementWidths } from '../utils';
import { exportCardAsImage, CardExportResult } from '../utils/cardExporter';
import { BlurUpImage } from './BlurUpImage';
import { BESPOKE_STICKER_ASSETS, BESPOKE_ASSETS_MAP } from '../data/bespokeStickers';
import { CardLayoutDecoration } from './CardLayoutDecoration';
import { ModularCardInterior, isModularLayoutVariant } from './templates/ModularCardInterior';
import { FONT_PAIRINGS, resolveCardTheme, ensureStudioFontsLoaded } from '../data/curatedThemes';

const LOTUS_PETALS = [
  { id: 'c', rotate: 0, delay: 0.36, scale: 1, opacity: 0.94 },
  { id: 'l1', rotate: -26, delay: 0.46, scale: 0.92, opacity: 0.88 },
  { id: 'r1', rotate: 26, delay: 0.46, scale: 0.92, opacity: 0.88 },
  { id: 'l2', rotate: -52, delay: 0.56, scale: 0.84, opacity: 0.8 },
  { id: 'r2', rotate: 52, delay: 0.56, scale: 0.84, opacity: 0.8 },
  { id: 'l3', rotate: -74, delay: 0.66, scale: 0.72, opacity: 0.7 },
  { id: 'r3', rotate: 74, delay: 0.66, scale: 0.72, opacity: 0.7 },
];

const LOTUS_DRIFTING = [
  { id: 'd1', x: -30, yEnd: 88, driftX: -18, rot: -40, delay: 0.84, dur: 0.62, scale: 0.86 },
  { id: 'd2', x: 26, yEnd: 96, driftX: 20, rot: 46, delay: 0.9, dur: 0.64, scale: 0.76 },
  { id: 'd3', x: -8, yEnd: 102, driftX: -10, rot: 58, delay: 0.98, dur: 0.58, scale: 0.68 },
  { id: 'd4', x: 16, yEnd: 84, driftX: 14, rot: -32, delay: 1.04, dur: 0.54, scale: 0.8 },
];

function OpeningLotusAnimation({
  isOpen,
  isDarkPaper,
  strokeColor,
  accentColor,
}: {
  isOpen: boolean;
  isDarkPaper: boolean;
  strokeColor: string;
  accentColor: string;
}) {
  const prefersReducedMotion = useReducedMotion();
  if (!isOpen) return null;

  const petalPath = 'M 100 108 C 84 90, 82 60, 100 36 C 118 60, 116 90, 100 108 Z';
  const fillColor = isDarkPaper ? 'rgba(200, 169, 106, 0.08)' : 'rgba(143, 67, 84, 0.06)';

  if (prefersReducedMotion) {
    return (
      <motion.div
        data-testid="opening-lotus-bloom"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.92 }}
        transition={{ duration: 0.35 }}
        className="pointer-events-none select-none flex items-center justify-center"
        aria-hidden="true"
      >
        <svg viewBox="0 0 200 205" className="w-24 h-24 sm:w-28 sm:h-28 overflow-visible" fill="none">
          <path d="M 100 194 C 99 170, 101 142, 100 108" stroke={strokeColor} strokeWidth="1.25" strokeLinecap="round" />
          <path d="M 100 160 C 84 154, 70 146, 60 136 C 76 136, 90 144, 100 154" stroke={strokeColor} strokeWidth="1.05" strokeLinejoin="round" fill={fillColor} />
          <path d="M 100 150 C 115 145, 128 138, 138 128 C 122 128, 109 136, 100 146" stroke={strokeColor} strokeWidth="1.05" strokeLinejoin="round" fill={fillColor} />
          {LOTUS_PETALS.slice().reverse().map((p) => (
            <g
              key={p.id}
              style={{
                transformOrigin: '100px 108px',
                transform: `rotate(${p.rotate}deg) scale(${p.scale})`,
                opacity: p.opacity,
              }}
            >
              <path d={petalPath} stroke={strokeColor} strokeWidth="1.2" strokeLinejoin="round" fill={fillColor} />
            </g>
          ))}
          <circle cx="100" cy="100" r="2.1" fill={accentColor} opacity="0.85" />
          <circle cx="94" cy="96" r="1.3" fill={accentColor} opacity="0.7" />
          <circle cx="106" cy="96" r="1.3" fill={accentColor} opacity="0.7" />
        </svg>
      </motion.div>
    );
  }

  return (
    <motion.div
      data-testid="opening-lotus-bloom"
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 1, 0.9] }}
      transition={{ duration: 1.45, times: [0, 0.1, 0.72, 1], ease: 'easeOut' }}
      className="relative pointer-events-none select-none flex items-center justify-center w-24 h-24 sm:w-28 sm:h-28"
      aria-hidden="true"
    >
      <svg viewBox="0 0 200 205" className="w-full h-full overflow-visible" fill="none">
        <motion.path
          d="M 100 194 C 99 170, 101 142, 100 108"
          stroke={strokeColor}
          strokeWidth="1.25"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0.35 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M 100 160 C 84 154, 70 146, 60 136 C 76 136, 90 144, 100 154"
          stroke={strokeColor}
          strokeWidth="1.05"
          strokeLinejoin="round"
          fill={fillColor}
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.88 }}
          transition={{ duration: 0.34, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M 100 150 C 115 145, 128 138, 138 128 C 122 128, 109 136, 100 146"
          stroke={strokeColor}
          strokeWidth="1.05"
          strokeLinejoin="round"
          fill={fillColor}
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.88 }}
          transition={{ duration: 0.34, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
        />
        {LOTUS_PETALS.slice().reverse().map((p) => (
          <motion.g
            key={p.id}
            style={{ transformOrigin: '100px 108px', willChange: 'transform, opacity' }}
            initial={{ scale: 0.16, rotate: p.rotate * 0.16, opacity: 0 }}
            animate={{ scale: p.scale, rotate: p.rotate, opacity: p.opacity }}
            transition={{ duration: 0.56, delay: p.delay, ease: [0.16, 1, 0.3, 1] }}
          >
            <path d={petalPath} stroke={strokeColor} strokeWidth="1.2" strokeLinejoin="round" fill={fillColor} />
          </motion.g>
        ))}
        <motion.g
          style={{ transformOrigin: '100px 104px', willChange: 'transform, opacity' }}
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.36, delay: 0.72, ease: 'easeOut' }}
        >
          <path d="M 92 108 Q 100 112 108 108" stroke={strokeColor} strokeWidth="1.15" strokeLinecap="round" />
          <circle cx="100" cy="99" r="2.1" fill={accentColor} opacity="0.9" />
          <circle cx="94" cy="95.5" r="1.3" fill={accentColor} opacity="0.72" />
          <circle cx="106" cy="95.5" r="1.3" fill={accentColor} opacity="0.72" />
        </motion.g>
      </svg>

      {LOTUS_DRIFTING.map((fp) => (
        <motion.svg
          key={fp.id}
          viewBox="0 0 18 24"
          className="absolute left-1/2 top-[34%] w-3 h-4 -ml-1.5 pointer-events-none"
          style={{ willChange: 'transform, opacity' }}
          fill="none"
          initial={{ x: fp.x, y: -10, rotate: 0, scale: fp.scale * 0.7, opacity: 0 }}
          animate={{
            x: [fp.x, fp.x + fp.driftX * 0.65, fp.x + fp.driftX],
            y: [-10, fp.yEnd * 0.52, fp.yEnd],
            rotate: [0, fp.rot * 0.6, fp.rot],
            scale: fp.scale,
            opacity: [0, 0.85, 0.5, 0],
          }}
          transition={{ duration: fp.dur, delay: fp.delay, times: [0, 0.25, 0.72, 1], ease: 'easeOut' }}
        >
          <path d="M 9 22 C 2 16, 2 7, 9 2 C 16 7, 16 16, 9 22 Z" stroke={strokeColor} strokeWidth="1.15" fill={fillColor} strokeLinejoin="round" />
        </motion.svg>
      ))}
    </motion.div>
  );
}

interface CardOpeningSimulationProps {
  design: CardDesign;
  onUpdateDesign?: (updated: CardDesign) => void;
  readOnly?: boolean;
  userZoom?: number;
  onZoomChange?: (zoom: number | ((prev: number) => number)) => void;
  className?: string;
  onRequestShare?: () => void;
  onRequestDownload?: () => void;
}

export default function CardOpeningSimulation({
  design,
  onUpdateDesign,
  readOnly = false,
  userZoom,
  onZoomChange,
  className,
  onRequestShare,
  onRequestDownload
}: CardOpeningSimulationProps) {
  // Extract custom text and image if custom elements exist
  const textElements = (design.elements || []).filter((e) => e.type === 'text' && e.text);
  const headlineEl = (design.elements || []).find(
    (e) => e.id.endsWith('-hl') || e.id.endsWith('-headline') || (e.type === 'text' && (e.fontSize || 0) >= 20)
  ) || textElements[0];

  const messageEl = (design.elements || []).find(
    (e) => (e.id.endsWith('-msg') || e.id.endsWith('-message')) && e.id !== headlineEl?.id
  ) || textElements.find((e) => e.id !== headlineEl?.id) || textElements[1];

  const customHeadline = headlineEl?.text;
  const customMessage = messageEl?.text;
  const customImage = (design.elements || []).find((e) => e.type === 'image')?.src || design.backgroundImage;
  const isModular = isModularLayoutVariant(design.layoutVariant);

  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const volume = 0.5;
  const [isMuted, setIsMuted] = useState(false);
  const [audioBlockedHint, setAudioBlockedHint] = useState(false);
  const [isDownloadingImage, setIsDownloadingImage] = useState(false);
  const [downloadModalUrl, setDownloadModalUrl] = useState<string | null>(null);
  const [downloadMeta, setDownloadMeta] = useState<CardExportResult | null>(null);
  const [downloadMode, setDownloadMode] = useState<'fold' | 'cover' | 'flat'>('fold');
  const [containerDims, setContainerDims] = useState<{ width: number; height: number }>({ width: 720, height: 520 });
  const [localZoom, setLocalZoom] = useState<number>(1);
  const [showSettings, setShowSettings] = useState<boolean>(false);
  const [isEmojiPickerOpen, setIsEmojiPickerOpen] = useState<boolean>(false);
  const [isCoverStyleOpen, setIsCoverStyleOpen] = useState<boolean>(false);
  const [stampPickerTab, setStampPickerTab] = useState<'emoji' | 'custom'>('emoji');



  // Custom synth settings
  const [activeTrack, setActiveTrack] = useState<string>(design.musicTrack || design.occasion || 'birthday');
  const [instrument, setInstrument] = useState<SynthInstrument>(design.musicInstrument || 'celeste');

  // Trigger elements pulses on beats
  const [beatPulse, setBeatPulse] = useState(false);

  // Decorative confetti falling particles
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; size: number; color: string; speedY: number; speedX: number; rotation: number; rotSpeed: number; shape: 'circle' | 'heart' | 'star' }>>([]);
  const particleIdRef = useRef(0);
  const coverSettingsRef = useRef<HTMLDivElement>(null);

  // Creative drifting music notes rising from the card
  const [noteParticles, setNoteParticles] = useState<Array<{ id: number; char: string; x: number; y: number; scale: number; opacity: number; vx: number; vy: number }>>([]);
  const noteParticleIdRef = useRef(0);

  // Screen-wide theme particles
  const [screenParticles, setScreenParticles] = useState<Array<{
    id: number;
    x: number;
    y: number;
    size: number;
    char: string;
    speedY: number;
    speedX: number;
    rotation: number;
    rotSpeed: number;
    opacity: number;
  }>>([]);
  const screenParticleIdRef = useRef(0);

  const animationFrameRef = useRef<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const customAudioRef = useRef<HTMLAudioElement | null>(null);
  const loadedAudioSrcRef = useRef<string>('');

  // Auto-respond to container resizing: measure width and available height for complete visibility
  useEffect(() => {
    if (!containerRef.current) return;

    const measure = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const parentRect = containerRef.current.parentElement?.getBoundingClientRect();

      const measuredW = rect.width || (parentRect ? parentRect.width : window.innerWidth);
      let measuredH = 520;
      if (parentRect && parentRect.height > 200) {
        measuredH = parentRect.height;
      } else if (typeof window !== 'undefined') {
        measuredH = Math.max(360, window.innerHeight * 0.65);
      }

      setContainerDims({
        width: Math.max(220, Math.round(measuredW)),
        height: Math.max(300, Math.round(measuredH))
      });
    };

    measure();

    const observer = new ResizeObserver(() => {
      measure();
    });
    observer.observe(containerRef.current);
    if (containerRef.current.parentElement) {
      observer.observe(containerRef.current.parentElement);
    }

    window.addEventListener('resize', measure);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  // Load curated fonts immediately for envelope cover & interior typography
  useEffect(() => {
    ensureStudioFontsLoaded();
  }, []);

  // Synchronize design props
  useEffect(() => {
    if (design.musicTrack && design.musicTrack !== activeTrack) {
      setActiveTrack(design.musicTrack);
    }
  }, [design.musicTrack]);

  useEffect(() => {
    if (design.musicInstrument && design.musicInstrument !== instrument) {
      setInstrument(design.musicInstrument);
    }
  }, [design.musicInstrument]);

  // Sync volume state of procedural engine & custom audio
  useEffect(() => {
    globalSynth.setVolume(isMuted ? 0 : volume);
    if (customAudioRef.current) {
      customAudioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  // Connect synthesizer callback to trigger dynamic drifting notes on beats
  useEffect(() => {
    globalSynth.setOnNoteTrigger((noteName) => {
      // Trigger instant pulse animation on card visual matrix
      setBeatPulse(true);
      setTimeout(() => setBeatPulse(false), 120);

      // Spawn drifting music chimes
      const chars = ['🎵', '🎶', '♩', '♪', '⭐'];
      const newNotes = Array.from({ length: 1 + Math.floor(Math.random() * 2) }).map(() => ({
        id: noteParticleIdRef.current++,
        char: chars[Math.floor(Math.random() * chars.length)],
        x: 35 + Math.random() * 30, // center areas
        y: 65, // above open line
        scale: 0.7 + Math.random() * 0.7,
        opacity: 1,
        vx: -1.2 + Math.random() * 2.4,
        vy: -2.5 - Math.random() * 3.0 // Float up
      }));

      setNoteParticles(prev => [...prev.slice(-25), ...newNotes]);
    });

    return () => {
      globalSynth.stop();
      if (customAudioRef.current) {
        customAudioRef.current.pause();
        customAudioRef.current = null;
      }
    };
  }, []);

  const startAudioPlayback = async (trackId: string, inst: SynthInstrument, mutedOverride?: boolean) => {
    if (trackId === 'none') return;
    const effectiveMuted = mutedOverride !== undefined ? mutedOverride : isMuted;
    const effectiveVol = effectiveMuted ? 0 : volume;

    if (trackId === 'custom') {
      globalSynth.stop();
      const audioSource = design.customAudioUrl || design.customAudioBase64;
      if (audioSource) {
        if (!customAudioRef.current) {
          customAudioRef.current = new Audio(audioSource);
          customAudioRef.current.loop = true;
          loadedAudioSrcRef.current = audioSource;
        } else if (loadedAudioSrcRef.current !== audioSource) {
          customAudioRef.current.pause();
          customAudioRef.current.src = audioSource;
          loadedAudioSrcRef.current = audioSource;
        }
        customAudioRef.current.volume = effectiveVol;
        try {
          await customAudioRef.current.play();
          setAudioBlockedHint(false);
          setIsPlaying(true);
        } catch {
          setAudioBlockedHint(true);
          setIsPlaying(false);
        }
      }
      return;
    }

    if (customAudioRef.current) {
      customAudioRef.current.pause();
    }
    try {
      globalSynth.setVolume(effectiveVol);
      globalSynth.playMelody(trackId, inst);
      setAudioBlockedHint(false);
      setIsPlaying(true);
    } catch {
      setAudioBlockedHint(true);
      setIsPlaying(false);
    }
  };

  // Update track/instrument/custom audio when they change
  useEffect(() => {
    if (isPlaying) {
      if (activeTrack === 'none') {
        globalSynth.stop();
        if (customAudioRef.current) {
          customAudioRef.current.pause();
        }
        setIsPlaying(false);
      } else {
        void startAudioPlayback(activeTrack, instrument);
      }
    } else {
      globalSynth.stop();
      if (customAudioRef.current) {
        customAudioRef.current.pause();
      }
    }
  }, [activeTrack, instrument, isPlaying, design.customAudioUrl, design.customAudioBase64]);

  // Handle Playback State Transitions
  const togglePlayMusic = () => {
    if (isPlaying) {
      globalSynth.stop();
      if (customAudioRef.current) {
        customAudioRef.current.pause();
      }
      setIsPlaying(false);
    } else {
      let targetTrack = activeTrack;
      if (targetTrack === 'none') {
        targetTrack = design.occasion || 'birthday';
        setActiveTrack(targetTrack);
        updateDesignField('musicTrack', targetTrack);
      }
      if (isMuted) {
        setIsMuted(false);
      }
      void startAudioPlayback(targetTrack, instrument, false);
    }
  };

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (!nextMuted) {
      setAudioBlockedHint(false);
      if (isOpen && !isPlaying && activeTrack !== 'none') {
        void startAudioPlayback(activeTrack, instrument, false);
      }
    }
  };

  const updateDesignField = (field: keyof CardDesign, value: any) => {
    if (onUpdateDesign) {
      onUpdateDesign({
        ...design,
        [field]: value
      });
    }
  };

  const handleDownloadCardImage = async (mode: 'fold' | 'cover' | 'flat' = downloadMode) => {
    try {
      setIsDownloadingImage(true);
      setDownloadMode(mode);
      const result = await exportCardAsImage(design, { mode, scale: 2.0 });
      setDownloadModalUrl(result.dataUrl);
      setDownloadMeta(result);

      try {
        const link = document.createElement('a');
        link.download = result.filename;
        link.href = result.dataUrl;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } catch (clickErr) {
        console.warn('Direct download link click intercepted by sandbox:', clickErr);
      }
    } catch (err) {
      console.error('Failed to download card snapshot', err);
      alert('Snapshot modal generated! You can long-press or right-click the card image to save it.');
    } finally {
      setIsDownloadingImage(false);
    }
  };

  // Drifting note particles physics loop
  useEffect(() => {
    const updatePhysics = () => {
      // 1. Confetti
      setParticles(prev => {
        if (prev.length === 0) return prev;
        return prev
          .map(p => ({
            ...p,
            y: p.y + p.speedY,
            x: p.x + p.speedX,
            rotation: p.rotation + p.rotSpeed
          }))
          .filter(p => p.y < 112 && p.x > -12 && p.x < 112);
      });

      // 2. Rising Music Notes
      setNoteParticles(prev => {
        if (prev.length === 0) return prev;
        return prev
          .map(p => ({
            ...p,
            x: p.x + p.vx * 0.25,
            y: p.y + p.vy * 0.25,
            vy: p.vy + 0.04, // slide down slightly as it fades
            opacity: p.opacity - 0.016
          }))
          .filter(p => p.opacity > 0 && p.y > -15 && p.x > -15 && p.x < 115);
      });

      animationFrameRef.current = requestAnimationFrame(updatePhysics);
    };

    animationFrameRef.current = requestAnimationFrame(updatePhysics);
    return () => {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    };
  }, []);

  // Floating emoji particles replaced by inline SVG OpeningLotusAnimation
  useEffect(() => {
    setScreenParticles([]);
  }, [isOpen]);

  // Confetti burst replaced by inline SVG OpeningLotusAnimation
  const spawnConfetti = () => {};

  // Envelope opening
  const handleOpenCardToggle = () => {
    const nextState = !isOpen;
    setIsOpen(nextState);

    if (nextState) {
      spawnConfetti();
      if (activeTrack !== 'none' && !isMuted) {
        void startAudioPlayback(activeTrack, instrument, false);
      }
    } else {
      setParticles([]);
      globalSynth.stop();
      if (customAudioRef.current) {
        customAudioRef.current.pause();
      }
      setIsPlaying(false);
    }
  };

  const activeTheme = resolveCardTheme(design);
  const activePairing = design.fontPairing
    ? FONT_PAIRINGS[design.fontPairing]
    : FONT_PAIRINGS[activeTheme.defaultFontPairing];

  const currentCoverTitle = design.coverTitle || 'A Special Gift For You';
  const currentCoverSubtitle = design.coverSubtitle || 'Tap the wax seal to open';
  const hasCustomFullPhoto = Boolean(design.coverImage && design.coverImageFull);
  const hasCuratedOrDefaultCover =
    !design.coverColor ||
    design.coverColor.toLowerCase() === activeTheme.coverBgColor.toLowerCase();
  const coverTextureUrl =
    !hasCustomFullPhoto && hasCuratedOrDefaultCover ? activeTheme.coverTextureUrl : undefined;
  const hasDeckleEnvelopePhoto =
    coverTextureUrl === '/assets/envelope/cover-ivory-linen.webp' ||
    coverTextureUrl === '/assets/envelope/cover-midnight-obsidian.webp' ||
    coverTextureUrl === '/assets/envelope/cover-blush-chamomile.webp';
  const isLightCoverInk =
    hasCustomFullPhoto
      ? true
      : hasCuratedOrDefaultCover
        ? (activeTheme.isDarkPaper || activeTheme.id === 'terracotta-atelier')
        : true;
  const coverBgColor = design.coverColor || activeTheme.coverBgColor;
  const coverBgGradient = design.coverGradient || activeTheme.coverGradient;
  const coverInkColor = hasCustomFullPhoto
    ? '#FAF7F0'
    : hasCuratedOrDefaultCover
      ? activeTheme.coverInkColor
      : '#FFFFFF';
  const coverSubInkColor = isLightCoverInk
    ? 'rgba(255, 250, 242, 0.88)'
    : 'rgba(38, 26, 19, 0.76)';
  const coverHairlineColor = isLightCoverInk
    ? 'rgba(255, 244, 222, 0.34)'
    : 'rgba(38, 26, 19, 0.18)';
  const coverTextShadow = isLightCoverInk
    ? '0 1px 10px rgba(0, 0, 0, 0.32)'
    : '0 1px 0 rgba(255, 255, 255, 0.45)';

  const currentRatio = 'portrait' as const;
  const profile = RATIO_PROFILES.portrait;

  const isMobile = containerDims.width < 640;
  // Dynamic breathing padding so 3D perspective and HUD bar never overlap closed envelope
  const padX = isMobile ? 36 : 60;
  const padY = isMobile ? 96 : 112;

  const availW = Math.max(160, containerDims.width - padX);
  const availH = Math.max(160, containerDims.height - padY);

  const baseW = profile.simPageWidth * 2;
  const baseH = profile.simPageHeight;

  // Maximum span in closed or open 3D state
  const maxSpanW = isOpen ? baseW * 1.05 : baseW * 0.65;
  const maxSpanH = baseH * (isOpen ? 1.05 : 1.12);

  const scaleX = availW / maxSpanW;
  const scaleY = availH / maxSpanH;

  // Auto-fit scale ensures the 3D card is NEVER cut off vertically or horizontally
  const autoFitScale = Math.min(scaleX, scaleY, 1.15);

  const activeZoom = userZoom ?? localZoom;
  const scaleFactor = Math.max(0.25, Number((autoFitScale * activeZoom).toFixed(3)));
  const simWidth = Math.round(baseW * scaleFactor);
  const simHeight = Math.round(baseH * scaleFactor);
  const blockScale = profile.blockScale;

  const touchStartRef = useRef<{ dist: number; initialZoom: number } | null>(null);

  const handleSimulationTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      const t1 = e.touches[0];
      const t2 = e.touches[1];
      const dist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
      touchStartRef.current = { dist: dist || 1, initialZoom: activeZoom };
    }
  };

  const handleSimulationTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 2 && touchStartRef.current) {
      if (e.cancelable) e.preventDefault();
      const t1 = e.touches[0];
      const t2 = e.touches[1];
      const dist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
      const ratio = dist / touchStartRef.current.dist;
      const nextZoom = Math.max(0.4, Math.min(3.0, Number((touchStartRef.current.initialZoom * ratio).toFixed(2))));
      handleZoomChange(nextZoom);
    }
  };

  const handleSimulationTouchEnd = (e: React.TouchEvent) => {
    if (e.touches.length < 2) {
      touchStartRef.current = null;
    }
  };

  const handleZoomChange = (nextZoom: number | ((prev: number) => number)) => {
    if (onZoomChange) {
      onZoomChange(nextZoom);
    } else {
      setLocalZoom(nextZoom);
    }
  };

  const handleWheel = (e: React.WheelEvent) => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      const delta = -e.deltaY;
      const zoomStep = delta > 0 ? 0.2 : -0.2;
      handleZoomChange(prev => Math.min(10.0, Math.max(0.4, Number((prev + zoomStep).toFixed(2)))));
    }
  };

  return (
    <div
      ref={containerRef}
      className={`w-full space-y-4 flex flex-col items-center select-none touch-none ${className || ''}`}
      onWheel={handleWheel}
      onTouchStart={handleSimulationTouchStart}
      onTouchMove={handleSimulationTouchMove}
      onTouchEnd={handleSimulationTouchEnd}
    >

      {/* 3D THEATRE FRAME */}
      <div
        className="relative w-full max-w-4xl bg-[#fffcf8] rounded-3xl border-2 border-[#eee6db] p-2.5 sm:p-5 md:p-8 flex flex-col items-center justify-center overflow-visible shadow-[0_16px_50px_rgba(0,0,0,0.04)]"
        style={{
          minHeight: `${Math.max(220, Math.round(simHeight + (isMobile ? 64 : 100)))}px`
        }}
      >
        {/* Background Atmosphere Layer (contained cleanly inside frame) */}
        <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
          {/* Ivory elegant shadow patterns */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#fffaeb_0%,_#fffcf8_100%)] pointer-events-none" />

          {/* Soft glowing layout corners */}
          <div className="absolute top-4 left-4 h-8 w-8 border-t-2 border-l-2 border-[#ebdcb9] opacity-30 pointer-events-none" />
          <div className="absolute bottom-4 right-4 h-8 w-8 border-b-2 border-r-2 border-[#ebdcb9] opacity-30 pointer-events-none" />
        </div>

        {/* TOP HUD BAR: Status / Aspect / Audio / Cover Style / Zoom Controls */}
        <div className="w-full flex items-center justify-between gap-1.5 sm:gap-2 mb-4 sm:mb-5 px-1 sm:px-2 z-20 shrink-0">
          {/* Left: Status Badge & Ratio & Cover Style Trigger */}
          <div className="flex items-center gap-1 sm:gap-1.5 flex-wrap">
            <span className="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-lg bg-white/80 border border-stone-200/80 text-[10px] sm:text-[11px] font-bold text-stone-700 flex items-center gap-1 sm:gap-1.5 shadow-2xs backdrop-blur-xs">
              <span className={`w-2 h-2 rounded-full ${isOpen ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`} />
              <span className="hidden xs:inline">{isOpen ? 'Inside Canvas' : 'Closed Envelope'}</span>
            </span>
            <span className="hidden md:inline-flex px-2 py-0.5 rounded-md bg-stone-100/80 text-[10px] font-mono text-stone-500 border border-stone-200">
              {profile.name}
            </span>

            {/* Quick 3D Cover Style & Image Switcher Button */}
            {!readOnly && (
              <button
                type="button"
                onClick={() => setIsCoverStyleOpen(true)}
                className="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-lg bg-amber-50 hover:bg-amber-100 border border-amber-300/80 text-amber-950 font-bold text-[10px] sm:text-[11px] flex items-center gap-1 sm:gap-1.5 transition cursor-pointer shadow-2xs active:scale-95"
                title="Customize Cover Coat, Background Photos & Custom Stamp"
              >
                <Palette size={12} className="text-amber-700" />
                <span className="hidden sm:inline">Cover Style</span>
                <span className="sm:hidden text-[10px]">Cover</span>
              </button>
            )}
          </div>

          {/* Right: Audio Mini-Bar & Zoom Controls */}
          <div className="flex items-center gap-1 sm:gap-1.5">
            {audioBlockedHint && !isMuted && (
              <span className="hidden lg:inline-flex px-2 py-0.5 rounded-md bg-amber-50 border border-amber-200 text-[10px] font-medium text-amber-800">
                Tap Play for sound
              </span>
            )}

            {/* Quick sound toggle */}
            <button
              type="button"
              onClick={togglePlayMusic}
              className={`px-2 py-1 rounded-lg border text-xs font-bold transition cursor-pointer flex items-center gap-1 ${isPlaying && !isMuted
                ? 'bg-amber-100 border-amber-300 text-amber-900 shadow-2xs'
                : 'bg-white border-stone-200 text-stone-600 hover:bg-stone-50'
                }`}
              title={isPlaying ? 'Pause soundtrack' : 'Play soundtrack'}
              aria-label={isPlaying ? 'Pause soundtrack' : 'Play soundtrack'}
            >
              {isPlaying ? <Pause size={12} /> : <Play size={12} />}
              <span className="hidden md:inline text-[10px]">{isPlaying ? 'Playing' : 'Music'}</span>
            </button>

            {/* Unobtrusive Mute / Unmute toggle */}
            <button
              type="button"
              onClick={handleToggleMute}
              className={`px-2 py-1 rounded-lg border transition cursor-pointer flex items-center gap-1 text-[10px] font-bold ${isMuted
                ? 'bg-stone-100 border-stone-300 text-stone-500 hover:bg-stone-200/70'
                : 'bg-white border-stone-200 text-stone-700 hover:bg-stone-50'
                }`}
              title={isMuted ? 'Unmute card audio' : 'Mute card audio'}
              aria-label={isMuted ? 'Unmute card audio' : 'Mute card audio'}
              aria-pressed={isMuted}
            >
              {isMuted ? <VolumeX size={12} /> : <Volume2 size={12} />}
              <span className="hidden sm:inline">{isMuted ? 'Muted' : 'Sound On'}</span>
            </button>

            {/* Zoom Controls (hidden on mobile - mobile uses pinch-to-zoom) */}
            <div className="hidden sm:flex items-center gap-0.5 bg-stone-100 p-0.5 rounded-lg border border-stone-200">
              <button
                type="button"
                onClick={() => handleZoomChange(prev => Math.max(0.4, Number((prev - 0.25).toFixed(2))))}
                className="p-1 rounded-md text-stone-600 hover:text-stone-900 hover:bg-white transition cursor-pointer"
                title="Zoom out (-)"
              >
                <ZoomOut size={12} />
              </button>
              <button
                type="button"
                onClick={() => handleZoomChange(1)}
                className="px-1.5 py-0.5 text-[10px] font-mono font-bold text-stone-700 hover:bg-white rounded transition"
                title="Reset Zoom (Fit to Screen)"
              >
                {Math.round(activeZoom * 100)}%
              </button>
              <button
                type="button"
                onClick={() => handleZoomChange(prev => Math.min(3.0, Number((prev + 0.25).toFixed(2))))}
                className="p-1 rounded-md text-stone-600 hover:text-stone-900 hover:bg-white transition cursor-pointer"
                title="Zoom in (+)"
              >
                <ZoomIn size={12} />
              </button>
            </div>
          </div>
        </div>

        {/* Confetti Particle Sheet */}
        <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
          {particles.map(p => (
            <div
              key={p.id}
              className="absolute"
              style={{
                left: `${p.x}%`,
                top: `${p.y}%`,
                width: `${p.size}px`,
                height: `${p.size}px`,
                backgroundColor: p.shape === 'circle' ? p.color : undefined,
                borderRadius: p.shape === 'circle' ? '50%' : undefined,
                color: p.color,
                transform: `rotate(${p.rotation}deg)`,
                opacity: 0.85,
              }}
            >
              {p.shape === 'heart' && (
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              )}
              {p.shape === 'star' && (
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
                  <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
              )}
            </div>
          ))}

          {/* DRifting music beats */}
          {noteParticles.map(p => (
            <div
              key={p.id}
              className="absolute select-none pointer-events-none font-sans text-stone-700/80 filter drop-shadow font-extrabold flex items-center justify-center transition-all duration-75"
              style={{
                left: `${p.x}%`,
                top: `${p.y}%`,
                transform: `scale(${p.scale})`,
                opacity: p.opacity,
                fontSize: '24px'
              }}
            >
              {p.char}
            </div>
          ))}
        </div>

        {/* 3D Pivot Frame */}
        <div
          id="preciouswishes-fold-card-container"
          className="relative transition-all duration-700 flex items-center justify-center overflow-visible"
          style={{
            width: `${simWidth}px`,
            height: `${simHeight}px`,
          }}
        >
          {/* Proportions scaling viewport */}
          <div
            className="absolute left-1/2 top-1/2 transition-all duration-700"
            style={{
              width: `${profile.simPageWidth * 2}px`,
              height: `${profile.simPageHeight}px`,
              transform: `translate(-50%, -50%) scale(${scaleFactor})`,
              transformOrigin: 'center center',
              perspective: '1800px',
            }}
          >
            {/* 3D Depth Card Box with smooth spring unboxing & subtle beat pulse */}
            <motion.div
              className={`absolute inset-0 select-none ${beatPulse ? 'scale-[1.015]' : ''}`}
              initial={false}
              animate={{
                x: isOpen ? '0%' : '-25%',
                scale: isOpen ? (beatPulse ? 1.015 : 1) : 1,
              }}
              transition={{ type: 'spring', stiffness: 115, damping: 18, mass: 0.9 }}
              style={{
                transformStyle: 'preserve-3d',
              }}
            >

              {/* BACK FLAP (Static right inner canvas panel) */}
              <div
                className="absolute right-0 top-0 w-1/2 h-full rounded-r-xl overflow-hidden border-l border-stone-200/40 shadow-2xl flex flex-col justify-between"
                style={{
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  opacity: isOpen ? 1 : 0,
                  visibility: isOpen ? 'visible' : 'hidden',
                  pointerEvents: isOpen ? 'auto' : 'none',
                  transition: 'opacity 0.35s ease, visibility 0.35s ease',
                  background: design.backgroundColor,
                  backgroundImage: design.backgroundImage
                    ? `url('${design.backgroundImage}')`
                    : (design.backgroundGradient ? design.backgroundGradient : undefined),
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  boxShadow: isOpen
                    ? '12px 18px 40px rgba(24,18,14,0.18), 0 4px 12px rgba(0,0,0,0.06)'
                    : 'none'
                }}
              >
                {/* Visual patterns layer */}
                {design.backgroundPattern === 'dots' && <div className="pointer-events-none absolute inset-0 pattern-dots opacity-40" />}
                {design.backgroundPattern === 'dots-white' && <div className="pointer-events-none absolute inset-0 pattern-dots-white opacity-40" />}
                {design.backgroundPattern === 'stripes' && <div className="pointer-events-none absolute inset-0 pattern-stripes opacity-40" />}
                {design.backgroundPattern === 'stripes-white' && <div className="pointer-events-none absolute inset-0 pattern-stripes-white opacity-40" />}
                {/* Tactile paper grain overlay */}
                <div className={`pointer-events-none absolute inset-0 ${activeTheme.paperGrainClass}`} />

                {/* Structural Interior Layout Decoration (Uses calibrated canvas elements when present) */}
                {isModular && (!design.elements || design.elements.length === 0) ? (
                  <div className={`absolute inset-0 overflow-hidden transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
                    <ModularCardInterior
                      templateId={(design as any).templateId || (design as any).id}
                      layoutVariant={design.layoutVariant}
                      headline={customHeadline}
                      message={customMessage}
                      image={customImage}
                      backgroundColor={design.backgroundColor}
                      className="w-full h-full"
                    />
                  </div>
                ) : (
                  <>
                    <CardLayoutDecoration
                      layoutVariant={design.layoutVariant}
                      tone={design.tone}
                    />

                    {/* Render Canvas element nodes */}
                    <div className={`absolute inset-0 p-3 overflow-hidden transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
                      {design.elements.map((el) => {
                        const fontClass = el.type === 'text' ? getFontFamilyClass(el.fontFamily || 'font-sans') : '';
                        const widthStyles = getTextElementWidths(el, currentRatio as any, true);
                        return (
                          <div
                            key={el.id}
                            style={{
                              left: `${el.x}%`,
                              top: `${el.y}%`,
                              zIndex: el.zIndex,
                              transform: `translate(-50%, -50%) rotate(${el.rotation || 0}deg) scale(${blockScale})`,
                              position: 'absolute',
                            }}
                            className="pointer-events-none"
                          >
                            {el.type === 'text' ? (
                              <p
                                style={{
                                  ...buildTextStyle(el),
                                  width: widthStyles.width,
                                  maxWidth: widthStyles.maxWidth,
                                }}
                                className={`${fontClass} leading-relaxed whitespace-pre-wrap ${el.bold ? 'font-bold' : ''} ${el.italic ? 'italic' : ''}`}
                              >
                                {el.text}
                              </p>
                            ) : el.type === 'sticker' ? (
                              <div
                                style={{
                                  width: `${el.width || el.fontSize || 40}px`,
                                  height: `${el.height || el.fontSize || 40}px`,
                                }}
                                className="flex items-center justify-center select-none"
                              >
                                <EmojiImage
                                  emoji={el.src || '💝'}
                                  className="max-w-full max-h-full object-contain"
                                />
                              </div>
                            ) : el.type === 'image' ? (
                              <div
                                style={{
                                  width: `${el.width || 120}px`,
                                  height: `${el.height || 100}px`,
                                  borderRadius: `${el.borderRadius || 0}px`
                                }}
                                className="overflow-hidden border border-amber-100 shadow-sm"
                              >
                                <img
                                  src={el.src}
                                  alt={el.alt || "Custom design snapshot photograph"}
                                  width={Math.round(el.width || 300)}
                                  height={Math.round(el.height || 300)}
                                  loading="lazy"
                                  decoding="async"
                                  crossOrigin={el.src?.startsWith('data:') ? undefined : 'anonymous'}
                                  referrerPolicy="no-referrer"
                                  className="h-full w-full object-cover"
                                />
                              </div>
                            ) : null}
                          </div>
                        );
                      })}
                    </div>
                  </>
                )}

                {/* Soft spine shade fold on right */}
                <div className="absolute top-0 left-0 w-4 h-full bg-gradient-to-r from-stone-900/10 to-transparent pointer-events-none" />
              </div>

              {/* STAGE LEFT: PAPER BACKING SHADOW MAT UNDER OPEN COVER */}
              <div
                className={`absolute left-0 top-0 w-1/2 h-full rounded-l-xl overflow-hidden pointer-events-none transition-opacity duration-500 ${isOpen ? 'opacity-100' : 'opacity-0'
                  }`}
                style={{
                  backgroundColor: activeTheme.isDarkPaper ? '#12131B' : '#F3ECE0',
                  boxShadow: isOpen
                    ? '-10px 16px 36px rgba(24,18,14,0.14), 0 3px 10px rgba(0,0,0,0.05)'
                    : 'none',
                }}
                aria-hidden="true"
              />

              {/* CARD COVER SHIELD: ROTATABLE FRONT COVER & INSIDE-LEFT SPREAD */}
              <motion.div
                onClick={() => {
                  if (!isOpen) handleOpenCardToggle();
                }}
                className={`absolute right-0 top-0 w-1/2 h-full rounded-r-xl select-none ${isOpen ? 'cursor-default' : 'cursor-pointer'}`}
                initial={false}
                animate={{
                  rotateY: isOpen ? -176 : 0,
                }}
                transition={{ type: 'spring', stiffness: 95, damping: 16, mass: 0.95 }}
                style={{
                  transformStyle: 'preserve-3d',
                  transformOrigin: 'left center',
                  zIndex: isOpen ? 15 : 40,
                }}
              >
                {/* FRONT COVER CARD FACE — Authentic Pinterest Flat-Lay Cotton & Botanical Photography */}
                <div
                  className="absolute inset-0 rounded-r-xl p-6 flex flex-col justify-between overflow-hidden shadow-xl"
                  style={{
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                    pointerEvents: isOpen ? 'none' : 'auto',
                    color: coverInkColor,
                    backgroundColor: coverBgColor,
                    backgroundImage: hasCustomFullPhoto
                      ? `url('${design.coverImage}')`
                      : coverTextureUrl
                        ? `url('${coverTextureUrl}')`
                        : coverBgGradient,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center center',
                    backgroundRepeat: 'no-repeat',
                    boxShadow: isOpen ? 'none' : '-10px 22px 44px rgba(24,18,14,0.24), 0 4px 12px rgba(0,0,0,0.08)',
                  }}
                >
                  {/* Whisper-soft lighting scrim for effortless ink contrast on real photos (no fake SVG flaps) */}
                  {(hasCustomFullPhoto || activeTheme.id === 'terracotta-atelier') && (
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background: hasCustomFullPhoto
                          ? 'linear-gradient(180deg, rgba(16,12,10,0.28) 0%, rgba(16,12,10,0.16) 45%, rgba(16,12,10,0.38) 100%)'
                          : 'radial-gradient(ellipse at 50% 52%, rgba(84,36,22,0.22) 0%, rgba(84,36,22,0.08) 65%, rgba(62,24,14,0.24) 100%)',
                      }}
                      aria-hidden="true"
                    />
                  )}
                  {!coverTextureUrl && !hasCustomFullPhoto && (
                    <div className={`absolute inset-0 pointer-events-none ${activeTheme.paperGrainClass}`} />
                  )}

                  {/* Subtle spine hinge depth along left binding edge */}
                  <div
                    className="pointer-events-none absolute inset-y-0 left-0 w-4 z-[4]"
                    style={{
                      background: isLightCoverInk
                        ? 'linear-gradient(90deg, rgba(0,0,0,0.28) 0%, transparent 100%)'
                        : 'linear-gradient(90deg, rgba(38,26,18,0.12) 0%, transparent 100%)',
                    }}
                    aria-hidden="true"
                  />

                  {/* Pattern overlays (only on non-photographic color coats) */}
                  {!hasCustomFullPhoto && design.coverPattern === 'stars' && (
                    <div className="absolute inset-0 opacity-12 pointer-events-none rounded-r-xl" style={{ backgroundImage: 'radial-gradient(circle, white 10%, transparent 11%)', backgroundSize: '26px 26px' }} />
                  )}
                  {!hasCustomFullPhoto && design.coverPattern === 'stripes' && (
                    <div className="absolute inset-0 opacity-10 pointer-events-none rounded-r-xl" style={{ backgroundImage: 'linear-gradient(45deg, white 25%, transparent 25%, transparent 75%, white 75%, white)', backgroundSize: '30px 30px' }} />
                  )}

                  {/* Subtle inset hairline frame ONLY on flat/non-envelope card stocks */}
                  {!hasDeckleEnvelopePhoto && (
                    <div
                      className="absolute inset-3.5 rounded-[3px] border pointer-events-none"
                      style={{ borderColor: coverHairlineColor, opacity: 0.55 }}
                      aria-hidden="true"
                    />
                  )}

                  {/* Quiet Top Salutation centered inside upper flap / margin */}
                  <div
                    className={`flex flex-col items-center justify-center relative z-10 text-center ${coverTextureUrl === '/assets/envelope/cover-midnight-obsidian.webp'
                      ? 'pt-9'
                      : hasDeckleEnvelopePhoto
                        ? 'pt-3'
                        : 'pt-4'
                      }`}
                  >
                    {design.recipientName ? (
                      <>
                        <span
                          className="text-[9px] uppercase tracking-[0.28em] font-serif italic"
                          style={{ color: coverSubInkColor, textShadow: coverTextShadow }}
                        >
                          For
                        </span>
                        <span
                          className={`text-base sm:text-lg tracking-wide leading-tight truncate max-w-[85%] ${activePairing.headlineFontClass}`}
                          style={{ color: coverInkColor, textShadow: coverTextShadow }}
                        >
                          {design.recipientName}
                        </span>
                      </>
                    ) : (
                      <span
                        className="text-[10px] font-serif italic tracking-[0.24em]"
                        style={{ color: coverSubInkColor, textShadow: coverTextShadow }}
                      >
                        {activeTheme.name}
                      </span>
                    )}
                  </div>

                  {/* Decorative core box — seal aligns cleanly over the photographed flap apex when present */}
                  <div
                    className={`flex-1 flex flex-col items-center gap-3 text-center relative z-20 ${coverTextureUrl === '/assets/envelope/cover-midnight-obsidian.webp'
                      ? 'justify-start pt-10'
                      : hasDeckleEnvelopePhoto
                        ? 'justify-start pt-8'
                        : 'justify-center py-2'
                      }`}
                  >
                    {/* 1. Optional Framed Cover Photo */}
                    {design.coverImage && !design.coverImageFull && (
                      <div className="h-24 w-20 rounded-sm border-[3px] border-[#FCF9F3] shadow-[0_8px_20px_rgba(0,0,0,0.18)] overflow-hidden bg-stone-100 rotate-[-1.5deg] relative group cursor-pointer mb-0.5 shrink-0">
                        <img
                          src={design.coverImage}
                          alt="Cover keepsake photograph"
                          width={80}
                          height={96}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover"
                          crossOrigin={design.coverImage?.startsWith('data:') ? undefined : 'anonymous'}
                          referrerPolicy="no-referrer"
                        />
                        {!readOnly && (
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1.5">
                            <label className="p-1.5 bg-white text-stone-900 rounded-full cursor-pointer hover:bg-stone-100 shadow" title="Replace cover photo">
                              <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => {
                                  const file = e.target.files?.[0];
                                  if (!file) return;
                                  const r = new FileReader();
                                  r.onload = async (ev) => {
                                    const rawDataUrl = ev.target?.result as string;
                                    const compressedDataUrl = await compressImageBase64(rawDataUrl, 600, 0.85);
                                    updateDesignField('coverImage', compressedDataUrl);
                                  };
                                  r.readAsDataURL(file);
                                }}
                                className="hidden"
                              />
                              <Upload size={10} />
                            </label>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                updateDesignField('coverImage', undefined);
                              }}
                              className="p-1.5 bg-red-600 text-white rounded-full hover:bg-red-700 shadow"
                              title="Remove photo"
                            >
                              <Trash2 size={10} />
                            </button>
                          </div>
                        )}
                      </div>
                    )}

                    {/* 2. Organic Hand-Pressed Wax Seal Trigger + Editable Cover Stamp */}
                    <div className="flex flex-col items-center gap-1.5 shrink-0 relative z-40">
                      <motion.button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleOpenCardToggle();
                        }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.94 }}
                        aria-label="Tap the wax seal to open"
                        className="relative h-[62px] w-[62px] flex items-center justify-center cursor-pointer select-none transition-transform z-40"
                        style={{
                          transform: 'translateZ(6px)',
                          borderRadius: '52% 48% 55% 45% / 46% 54% 48% 52%',
                          background: `radial-gradient(circle at 32% 28%, rgba(255,255,255,0.12) 0%, transparent 44%), radial-gradient(circle at 46% 42%, ${activeTheme.waxColor} 0%, ${activeTheme.waxEdgeColor} 100%)`,
                          color: activeTheme.waxTextColor,
                          boxShadow: '5px 10px 18px -4px rgba(24, 16, 10, 0.38), 1px 2px 5px rgba(0, 0, 0, 0.2), inset 0 1px 2px rgba(255, 255, 255, 0.14), inset -2px -4px 7px rgba(0, 0, 0, 0.32)',
                        }}
                        title="Tap the wax seal to open this card"
                      >
                        {/* Recessed inner brass-stamp impression ring */}
                        <span
                          className="absolute inset-[7px] rounded-full pointer-events-none"
                          style={{
                            border: `1px solid ${activeTheme.waxRimColor}`,
                            opacity: 0.58,
                            boxShadow: 'inset 0 1.5px 3px rgba(0,0,0,0.34), 0 1px 0 rgba(255,255,255,0.18)',
                          }}
                        />
                        {design.coverStampImage ? (
                          <BlurUpImage
                            src={design.coverStampImage}
                            alt="Wax seal emblem"
                            aspectRatio="h-9 w-9"
                            className="h-9 w-9 object-cover rounded-full pointer-events-none"
                          />
                        ) : design.coverEmoji && design.coverEmoji !== 'none' ? (
                          <EmojiImage emoji={design.coverEmoji} className="h-7 w-7 pointer-events-none" />
                        ) : (
                          <span className={`text-xl font-serif font-semibold tracking-tight pointer-events-none ${activePairing.headlineFontClass}`}>
                            {design.senderName?.[0]?.toUpperCase() || design.recipientName?.[0]?.toUpperCase() || 'W'}
                          </span>
                        )}
                      </motion.button>

                      {!readOnly && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setIsEmojiPickerOpen(true);
                          }}
                          className="px-2 py-0.5 rounded-full text-[9px] font-bold border transition cursor-pointer backdrop-blur-[2px]"
                          style={{
                            color: coverInkColor,
                            borderColor: coverHairlineColor,
                            backgroundColor: isLightCoverInk
                              ? 'rgba(20,18,16,0.34)'
                              : 'rgba(255,252,246,0.68)',
                          }}
                          title="Customize wax emblem or cover photo stamp"
                        >
                          Edit Emblem
                        </button>
                      )}
                    </div>

                    <div
                      className={`space-y-1.5 w-full relative z-30 ${hasDeckleEnvelopePhoto ? 'mt-5' : 'mt-1'}`}
                      onClick={(e) => e.stopPropagation()}
                    >
                      {readOnly ? (
                        <>
                          <h2
                            className={`text-[19px] font-bold tracking-[0.01em] leading-snug px-2 ${activePairing.headlineFontClass}`}
                            style={{ color: coverInkColor, textShadow: coverTextShadow }}
                          >
                            {currentCoverTitle}
                          </h2>
                          <p
                            className={`text-[11px] italic tracking-wide px-2 ${activePairing.bodyFontClass}`}
                            style={{ color: coverSubInkColor, textShadow: coverTextShadow }}
                          >
                            {currentCoverSubtitle}
                          </p>
                        </>
                      ) : (
                        <div className="flex flex-col items-center gap-1.5 w-full px-2">
                          <input
                            type="text"
                            aria-label="Cover title"
                            value={design.coverTitle || ''}
                            placeholder="Cover Title..."
                            onChange={(e) => {
                              updateDesignField('coverTitle', e.target.value);
                            }}
                            style={{ color: coverInkColor, textShadow: coverTextShadow }}
                            className={`w-full text-center text-sm font-bold tracking-wide border border-transparent rounded-md px-1.5 py-0.5 focus:outline-none ${activePairing.headlineFontClass} ${isLightCoverInk
                              ? 'bg-black/20 hover:bg-black/30 focus:bg-black/45 focus:border-white/40 placeholder-white/70'
                              : 'bg-white/35 hover:bg-white/55 focus:bg-white/80 focus:border-stone-400/50 placeholder-stone-500'
                              }`}
                          />
                          <input
                            type="text"
                            aria-label="Cover subtitle"
                            value={design.coverSubtitle || ''}
                            placeholder="Tap the wax seal to open..."
                            onChange={(e) => {
                              updateDesignField('coverSubtitle', e.target.value);
                            }}
                            style={{ color: coverSubInkColor, textShadow: coverTextShadow }}
                            className={`w-full text-center text-[10px] tracking-wide italic border border-transparent rounded-md px-1.5 py-0.5 focus:outline-none ${activePairing.bodyFontClass} ${isLightCoverInk
                              ? 'bg-black/20 hover:bg-black/30 focus:bg-black/45 focus:border-white/40 placeholder-white/65'
                              : 'bg-white/35 hover:bg-white/55 focus:bg-white/80 focus:border-stone-400/50 placeholder-stone-500'
                              }`}
                          />
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-center relative z-10 gap-2.5 pb-1.5">
                    <div className="h-px w-7" style={{ backgroundColor: coverHairlineColor }} />
                    <span
                      className="text-[10px] font-serif italic tracking-[0.14em] whitespace-nowrap"
                      style={{ color: coverSubInkColor, textShadow: coverTextShadow }}
                    >
                      Break the seal to open
                    </span>
                    <div className="h-px w-7" style={{ backgroundColor: coverHairlineColor }} />
                  </div>
                </div>

                {/* INNER REVERSE BACK OF COVER SHEET (Unfolded Left Spread When Open) */}
                <div
                  className="absolute inset-0 rounded-l-xl border-r overflow-hidden"
                  style={{
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                    pointerEvents: isOpen ? 'auto' : 'none',
                    transform: 'rotateY(180deg)',
                    backgroundColor: activeTheme.isDarkPaper ? '#161822' : '#FAF6EE',
                    borderColor: activeTheme.isDarkPaper ? 'rgba(212, 175, 55, 0.25)' : 'rgba(180, 155, 118, 0.35)',
                    boxShadow: 'inset -6px 0 18px rgba(0,0,0,0.04)'
                  }}
                >
                  <div className={`pointer-events-none absolute inset-0 ${activeTheme.paperGrainClass}`} />
                  <div className="relative z-10 h-full w-full p-6 flex flex-col justify-between">
                    <div className="space-y-2 mt-4 text-center">
                      <span
                        className="text-[9px] uppercase font-bold tracking-widest block font-sans"
                        style={{ color: activeTheme.isDarkPaper ? 'rgba(250, 245, 232, 0.65)' : '#78716c' }}
                      >
                        {activeTheme.name}
                      </span>
                      <div className="h-0.5 w-8 mx-auto rounded-full" style={{ backgroundColor: activeTheme.accentColor }} />
                      {design.recipientName && (
                        <p
                          className={`text-sm pt-2 ${activePairing.headlineFontClass}`}
                          style={{ color: activeTheme.isDarkPaper ? '#FAF5E8' : '#251812' }}
                        >
                          Dearest {design.recipientName}
                        </p>
                      )}
                    </div>

                    {/* Tactile inner keepsake seal */}
                    <div
                      className="w-12 h-12 rounded-full border flex items-center justify-center mx-auto shadow-xs"
                      style={{
                        borderColor: activeTheme.frameColor,
                        backgroundColor: activeTheme.isDarkPaper ? '#1F222E' : '#FFFFFF',
                      }}
                    >
                      <Heart size={16} style={{ color: activeTheme.waxColor }} />
                    </div>

                    <div
                      className="text-center text-[10px] space-y-1"
                      style={{ color: activeTheme.isDarkPaper ? 'rgba(250, 245, 232, 0.6)' : '#8c8378' }}
                    >
                      {design.senderName && (
                        <p className={`text-xs ${activePairing.bodyFontClass}`} style={{ color: activeTheme.isDarkPaper ? '#D8CEBA' : '#5C463B' }}>
                          From {design.senderName}
                        </p>
                      )}
                      <span className="font-mono italic block">preciouswishes.com</span>
                    </div>
                  </div>
                  {/* Soft spine crease along right edge */}
                  <div className="absolute top-0 right-0 w-4 h-full bg-gradient-to-l from-stone-900/10 to-transparent pointer-events-none" />
                </div>

              </motion.div>

            </motion.div>
          </div>
        </div>

        {/* Inline SVG lotus reveal timed with card opening */}
        {isOpen && (
          <div className="pointer-events-none flex justify-center -mb-2 mt-2 z-30">
            <OpeningLotusAnimation
              isOpen={isOpen}
              isDarkPaper={activeTheme.isDarkPaper}
              strokeColor={activeTheme.isDarkPaper ? activeTheme.accentColor || '#C8A96A' : activeTheme.waxColor || '#8F4354'}
              accentColor={activeTheme.isDarkPaper ? '#F2E8D5' : activeTheme.frameColor || '#5E4246'}
            />
          </div>
        )}

        {/* Envelope toggle actions */}
        <div className="flex flex-col items-center gap-2 mt-6 z-20">
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            onClick={handleOpenCardToggle}
            className="rounded-full bg-stone-900 hover:bg-stone-800 text-stone-100 font-bold px-6 py-2.5 text-xs uppercase tracking-wider transition shadow-md flex items-center gap-2 cursor-pointer font-mono"
          >
            {isOpen ? 'Close Card' : 'Tap the Wax Seal to Open'}
          </motion.button>
        </div>

      </div>

      {/* AUDIO INSTRUMENTATION & COVER STYLE CONTROLLERS */}
      {!readOnly && (
        <div className="w-full flex flex-col items-center">
          <button
            type="button"
            onClick={() => setShowSettings(!showSettings)}
            className="px-4 py-2 rounded-xl bg-white hover:bg-stone-50 text-stone-700 font-bold text-xs flex items-center gap-2 transition cursor-pointer border border-stone-200 shadow-2xs mt-1"
          >
            <Settings size={14} className={showSettings ? 'rotate-90 transition-transform' : 'transition-transform'} />
            <span>{showSettings ? 'Hide Sound & Cover Customizer' : 'Customize Envelope Cover & Sound Chimes'}</span>
          </button>

          {showSettings && (
            <div className="w-full grid gap-6 md:grid-cols-2 mt-4 text-[#373335] animate-fadeIn">

              {/* PROCEDURAL AUDIO STUDIO SECTION */}
              <div className="bg-[#fffcf8] rounded-2xl border border-[#ebdcb9] p-5 shadow-sm space-y-4 text-stone-800">
                <div className="flex items-center gap-2.5 border-b border-stone-200/50 pb-3">
                  <div className="h-8 w-8 rounded-full bg-amber-50 text-amber-700 flex items-center justify-center">
                    <Disc size={15} />
                  </div>
                  <h3 className="text-xs font-mono uppercase tracking-wider font-extrabold text-[#372d30]">Card Music</h3>
                </div>

                <div className="space-y-4 text-xs font-sans">

                  {/* Play state banner details */}
                  <div className="bg-[#fffcf8] border border-[#f0f0ed] p-3 rounded-xl flex items-center justify-between gap-3 shadow-[inset_0_2px_4px_rgba(0,0,0,0.01)]">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={togglePlayMusic}
                        className={`h-10 w-10 rounded-full flex items-center justify-center text-white shadow-sm active:scale-90 transition-all ${isPlaying ? 'bg-amber-600 hover:bg-amber-700' : 'bg-stone-900 hover:bg-stone-800'
                          }`}
                      >
                        {isPlaying ? <Pause size={14} /> : <Play size={14} className="ml-0.5" />}
                      </button>
                      <div>
                        <span className="font-bold text-stone-850 text-[11px] block uppercase font-mono">
                          {isPlaying ? 'Playing' : 'Paused'}
                        </span>
                        <span className="text-[10px] text-stone-550 truncate max-w-[200px] block">
                          {activeTrack === 'none' ? 'Silent' : MELODIES[activeTrack]?.title || activeTrack}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {/* Vol controls */}
                      <button
                        onClick={() => setIsMuted(!isMuted)}
                        className={`h-8 w-8 rounded-lg flex items-center justify-center border transition ${isMuted ? 'bg-stone-50 border-stone-300 text-stone-600' : 'bg-white border-stone-200 hover:bg-stone-50'
                          }`}
                      >
                        {isMuted ? <VolumeX size={13} /> : <Volume2 size={13} />}
                      </button>
                    </div>
                  </div>

                  {/* Export Card Image option */}
                  <div className="pt-2 pb-2.5 border-y border-stone-100 flex flex-col gap-2">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {onRequestShare && (
                        <button
                          type="button"
                          onClick={onRequestShare}
                          className="relative inline-flex items-center justify-center gap-2 rounded-xl border border-stone-900 bg-gradient-to-r from-amber-400 via-amber-300 to-amber-400 hover:from-amber-300 hover:to-amber-200 text-stone-950 px-4 py-2.5 text-xs font-black shadow-[3px_3px_0px_0px_rgba(28,25,23,1)] hover:shadow-[1px_1px_0px_0px_rgba(28,25,23,1)] hover:translate-x-[1px] hover:translate-y-[1px] active:shadow-[0px_0px_0px_0px_rgba(28,25,23,1)] active:translate-x-[2px] active:translate-y-[2px] transition-all cursor-pointer tracking-wide"
                        >
                          <Send size={13} className="text-stone-950" />
                          <span>Share Web Link</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={onRequestDownload ? onRequestDownload : () => handleDownloadCardImage()}
                        disabled={isDownloadingImage}
                        aria-label="Save greeting card as PNG image"
                        className={`relative inline-flex items-center justify-center gap-2 rounded-xl border border-stone-900 bg-white hover:bg-stone-50 text-stone-950 px-4 py-2.5 text-xs font-bold shadow-[3px_3px_0px_0px_rgba(28,25,23,1)] hover:shadow-[1px_1px_0px_0px_rgba(28,25,23,1)] hover:translate-x-[1px] hover:translate-y-[1px] active:shadow-[0px_0px_0px_0px_rgba(28,25,23,1)] active:translate-x-[2px] active:translate-y-[2px] transition-all cursor-pointer tracking-wide duration-100 disabled:opacity-50 disabled:pointer-events-none ${!onRequestShare ? 'col-span-2' : ''}`}
                      >
                        <Download size={13} className="text-stone-950" />
                        <span>{isDownloadingImage ? 'Generating Image...' : 'Save Card Image (PNG)'}</span>
                      </button>
                    </div>
                    <p className="text-[9px] text-stone-500 text-center font-sans">
                      Anyone with your private link can view your card with full 3D envelope opening and melody. You can also download HD PNG images.
                    </p>
                  </div>

                  {/* Instrument Style choices */}
                  <div className="space-y-1.5">
                    <label className="text-[9px] uppercase tracking-wider font-bold text-stone-500 font-mono">Instrument</label>
                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
                      {[
                        { id: 'celeste', label: 'Celeste', desc: 'Music box' },
                        { id: 'flute', label: 'Flute', desc: 'Woodwind' },
                        { id: 'violin', label: 'Violin', desc: 'Strings' },
                        { id: 'chime', label: 'Bells', desc: 'Chimes' },
                        { id: 'ambient', label: 'Pad', desc: 'Warm' },
                        { id: 'arcade', label: 'Retro', desc: '8-bit' }
                      ].map((inst) => (
                        <button
                          key={inst.id}
                          onClick={() => {
                            setInstrument(inst.id as SynthInstrument);
                            updateDesignField('musicInstrument', inst.id);
                          }}
                          className={`rounded-xl p-2 border text-center transition cursor-pointer flex flex-col items-center justify-center gap-0.5 ${instrument === inst.id
                            ? 'border-amber-500 bg-amber-50 font-bold text-amber-950 shadow-sm'
                            : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-50'
                            }`}
                        >
                          <span className="text-[10px] font-bold block leading-none">{inst.label}</span>
                          <span className="text-[8px] text-stone-400 block font-normal leading-none mt-0.5">{inst.desc}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Composition Note Sequence selections */}
                  <div className="space-y-1.5">
                    <label className="text-[9px] uppercase tracking-wider font-bold text-stone-500 font-mono">Song</label>
                    <div className="grid grid-cols-2 gap-1.5 max-h-[140px] overflow-y-auto pr-1">
                      <button
                        onClick={() => {
                          setActiveTrack('none');
                          updateDesignField('musicTrack', 'none');
                        }}
                        className={`text-left rounded-xl px-3 py-2 border transition flex items-center justify-between text-[10px] cursor-pointer ${activeTrack === 'none'
                          ? 'border-red-400 bg-red-50/50 font-bold text-red-950'
                          : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-50'
                          }`}
                      >
                        <span>Silent</span>
                      </button>
                      {Object.entries(MELODIES).filter(([id]) => id !== 'christmas').map(([id, melody]) => (
                        <button
                          key={id}
                          onClick={() => {
                            setActiveTrack(id);
                            updateDesignField('musicTrack', id);
                            if (!isPlaying) {
                              setIsPlaying(true);
                            }
                          }}
                          className={`text-left rounded-xl px-3 py-2 border transition flex items-center justify-between text-[10px] cursor-pointer ${activeTrack === id
                            ? 'border-amber-500 bg-amber-50 font-bold text-amber-950'
                            : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-55'
                            }`}
                        >
                          <span className="truncate pr-2 font-bold">{melody.title}</span>
                          {activeTrack === id && <span className="h-2 w-2 rounded-full bg-amber-500 shrink-0" />}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Custom Audio Upload Block */}
                  <div className="space-y-2 border-t border-stone-100 pt-3.5">
                    <label className="text-[9px] uppercase tracking-wider font-bold text-stone-500 font-mono block">
                      OR: Upload Your Own Audio Track
                    </label>

                    {(design.customAudioUrl || design.customAudioBase64) ? (
                      <div className="flex items-center justify-between bg-amber-50/40 border border-amber-200 rounded-xl p-2.5 text-xs">
                        <div className="flex items-center gap-2 truncate">
                          <Music size={13} className="text-amber-600 shrink-0" />
                          <div className="truncate">
                            <p className="font-bold text-stone-900 truncate text-[10px] leading-tight">
                              {design.customAudioName || 'My Uploaded Audio'}
                            </p>
                            <p className="text-[8px] text-stone-400 font-mono">Custom track imported</p>
                          </div>
                        </div>

                        <div className="flex gap-1.5 shrink-0">
                          <button
                            onClick={() => {
                              setActiveTrack('custom');
                              updateDesignField('musicTrack', 'custom');
                              if (!isPlaying) setIsPlaying(true);
                            }}
                            className={`rounded-lg px-2.5 py-1 text-[9px] font-bold cursor-pointer transition ${activeTrack === 'custom'
                              ? 'bg-stone-950 text-white shadow-xs'
                              : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-50'
                              }`}
                          >
                            Select
                          </button>
                          <button
                            onClick={() => {
                              if (customAudioRef.current) {
                                customAudioRef.current.pause();
                                customAudioRef.current = null;
                              }
                              if (design.customAudioUrl) {
                                try {
                                  URL.revokeObjectURL(design.customAudioUrl);
                                } catch (e) { }
                              }
                              if (onUpdateDesign) {
                                onUpdateDesign({
                                  ...design,
                                  customAudioUrl: undefined,
                                  customAudioBase64: undefined,
                                  customAudioName: undefined,
                                  musicTrack: activeTrack === 'custom' ? 'none' : design.musicTrack
                                });
                              }
                              if (activeTrack === 'custom') {
                                setActiveTrack('none');
                                setIsPlaying(false);
                              }
                            }}
                            className="rounded-lg border border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100 px-2 py-1 text-[9px] font-bold cursor-pointer transition"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    ) : (
                      <label className="flex flex-col items-center justify-center gap-1.5 border border-dashed border-stone-200 rounded-xl p-3.5 bg-white hover:border-amber-400 hover:bg-amber-50/5 transition cursor-pointer text-center text-xs">
                        <input
                          type="file"
                          accept="audio/*"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              if (file.size > 1.5 * 1024 * 1024) {
                                alert("Please select an audio file under 1.5MB to keep your shareable URL perfectly stable.");
                                return;
                              }

                              // Revoke old object URL if exists
                              if (design.customAudioUrl) {
                                try {
                                  URL.revokeObjectURL(design.customAudioUrl);
                                } catch (e) { }
                              }

                              const audioUrl = URL.createObjectURL(file);
                              const reader = new FileReader();
                              reader.onload = (event) => {
                                const base64Data = event.target?.result as string;
                                if (onUpdateDesign) {
                                  onUpdateDesign({
                                    ...design,
                                    customAudioUrl: audioUrl,
                                    customAudioBase64: base64Data,
                                    customAudioName: file.name,
                                    musicTrack: 'custom'
                                  });
                                }
                                setActiveTrack('custom');
                                if (!isPlaying) setIsPlaying(true);
                              };
                              reader.readAsDataURL(file);
                            }
                          }}
                          className="hidden"
                        />
                        <Upload size={14} className="text-stone-400" />
                        <span className="text-[10px] font-bold text-stone-700">Choose MP3 / WAV / M4A file</span>
                        <span className="text-[8px] text-stone-400">Drag & drop or browse (Max 1.5MB)</span>
                      </label>
                    )}
                    <p className="text-[8.5px] text-stone-400 italic leading-normal">
                      Custom audio tracks are serialized into the shared URL base64 payload. Recipients will automatically play this when opening the card!
                    </p>
                  </div>

                </div>
              </div>

              {/* FRONT COVER ART & PARALLAX CUSTOMIZER */}
              <div ref={coverSettingsRef} className="bg-[#fffcf8] rounded-2xl border border-[#ebdcb9] p-5 shadow-sm space-y-4 text-stone-800">
                <div className="flex items-center gap-2.5 border-b border-stone-200/50 pb-3">
                  <div className="h-8 w-8 rounded-full bg-stone-100 text-stone-700 flex items-center justify-center">
                    <Settings size={15} />
                  </div>
                  <div>
                    <h3 className="text-xs font-mono uppercase tracking-wider font-extrabold text-[#372d30]">Front Cover Slide</h3>
                    <p className="text-[10px] text-stone-550 leading-relaxed font-sans">Decorate the card envelope cover titles, styles, and shades.</p>
                  </div>
                </div>

                <div className="space-y-3.5 text-xs text-stone-800 font-sans">
                  {/* Title input */}
                  <div className="space-y-1">
                    <label className="text-[9px] uppercase tracking-wider font-bold text-stone-500 block font-mono">Front Panel Cover Title</label>
                    <input
                      type="text"
                      placeholder="E.g., A Special Gift For You"
                      value={design.coverTitle || ''}
                      onChange={(e) => updateDesignField('coverTitle', e.target.value)}
                      className="w-full text-xs rounded-xl border border-stone-200 bg-white px-3 py-2 max-w-full focus:outline-none focus:ring-1 focus:ring-amber-300"
                    />
                  </div>

                  {/* Subtitle fields */}
                  <div className="space-y-1">
                    <label className="text-[9px] uppercase tracking-wider font-bold text-stone-500 block font-mono">Front Panel Action Callout</label>
                    <input
                      type="text"
                      placeholder="E.g., Click to reveal inner wishes..."
                      value={design.coverSubtitle || ''}
                      onChange={(e) => updateDesignField('coverSubtitle', e.target.value)}
                      className="w-full text-xs rounded-xl border border-stone-200 bg-white px-3 py-2 max-w-full focus:outline-none focus:ring-1 focus:ring-amber-300"
                    />
                  </div>

                  {/* Color selectors */}
                  <div className="space-y-1">
                    <label className="text-[9px] uppercase tracking-wider font-bold text-stone-500 block font-mono">Cover Color Coat</label>
                    <div className="flex flex-wrap gap-1.5 font-sans">
                      {[
                        { name: 'Peach Blush', base: '#fb7185', grad: 'linear-gradient(135deg, #f43f5e, #fda4af)' },
                        { name: 'Sage Green', base: '#86efac', grad: 'linear-gradient(135deg, #15803d, #86efac)' },
                        { name: 'Warm Terracotta', base: '#f97316', grad: 'linear-gradient(135deg, #c2410c, #fed7aa)' },
                        { name: 'Lavender Amethyst', base: '#bf5af2', grad: 'linear-gradient(135deg, #6c25aa, #dfb5fa)' },
                        { name: 'Amber Glow', base: '#f59e0b', grad: 'linear-gradient(135deg, #b45309, #fde047)' }
                      ].map((preset, idx) => (
                        <button
                          key={idx}
                          onClick={() => {
                            updateDesignField('coverColor', preset.base);
                            updateDesignField('coverGradient', preset.grad);
                          }}
                          className={`h-7 px-2 px-2.5 rounded-lg border text-[9px] font-bold transition-all text-white/90 cursor-pointer ${coverBgColor === preset.base ? 'ring-2 ring-amber-500 border-white' : 'border-stone-200'
                            }`}
                          style={{ background: preset.grad }}
                        >
                          {preset.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Pattern selectors */}
                  <div className="space-y-1">
                    <label className="text-[9px] uppercase tracking-wider font-bold text-stone-500 block font-mono">Cover Pattern Texture</label>
                    <div className="flex gap-1.5 font-sans">
                      {[
                        { id: 'none', label: 'Plain Surface' },
                        { id: 'stars', label: 'Starry Sky' },
                        { id: 'stripes', label: 'Classic Stripes' }
                      ].map((pat) => (
                        <button
                          key={pat.id}
                          onClick={() => updateDesignField('coverPattern', pat.id === 'none' ? undefined : pat.id)}
                          className={`px-3 py-1.5 rounded-lg border text-[10px] font-bold transition-all cursor-pointer ${(design.coverPattern || 'none') === pat.id
                            ? 'border-amber-500 bg-amber-50 text-amber-900 shadow-sm'
                            : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-50'
                            }`}
                        >
                          {pat.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Cover Emoji / Icon picker */}
                  <div className="space-y-1.5 pt-1">
                    <div className="flex items-center justify-between">
                      <label className="text-[9px] uppercase tracking-wider font-bold text-stone-500 block font-mono">Front Cover Emoji / Icon</label>
                      <button
                        type="button"
                        onClick={() => updateDesignField('coverEmoji', (design.coverEmoji === 'none' ? undefined : 'none'))}
                        className={`text-[9px] font-bold px-2 py-0.5 rounded transition-colors ${design.coverEmoji === 'none'
                          ? 'bg-stone-800 text-white'
                          : 'bg-stone-100 hover:bg-stone-200 text-stone-600'
                          }`}
                      >
                        {design.coverEmoji === 'none' ? '✓ Emoji Hidden' : 'Remove Emojis'}
                      </button>
                    </div>
                    {design.coverEmoji !== 'none' && (
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap gap-1 bg-stone-50 p-2 rounded-xl border border-stone-200">
                          {['💝', '🎂', '🎉', '🌹', '💐', '👑', '✨', '💖', '🎁', '🌟', '🥂', '🕊️', '🎈', '🧸', '💍', '🎓'].map((emo) => (
                            <button
                              key={emo}
                              type="button"
                              onClick={() => updateDesignField('coverEmoji', emo)}
                              className={`w-7 h-7 flex items-center justify-center rounded-lg text-sm transition-all cursor-pointer ${(design.coverEmoji || design.elements?.[0]?.src || '💝') === emo
                                ? 'bg-amber-100 border border-amber-400 scale-110 shadow-sm'
                                : 'hover:bg-white hover:shadow-xs'
                                }`}
                            >
                              {emo}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Custom cover visual uploader */}
                  <div className="space-y-1 pt-1">
                    <label className="text-[9px] uppercase tracking-wider font-bold text-stone-500 block font-mono font-bold">Front Decorative Visual Photo</label>
                    <div className="flex items-center gap-2">
                      <label className="flex-1 flex items-center justify-center gap-1.5 rounded-xl border border-dashed border-stone-300 bg-white hover:bg-stone-50 p-2 text-center cursor-pointer">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (!file) return;
                            const r = new FileReader();
                            r.onload = async (ev) => {
                              const rawDataUrl = ev.target?.result as string;
                              const compressedDataUrl = await compressImageBase64(rawDataUrl, 200);
                              updateDesignField('coverImage', compressedDataUrl);
                            };
                            r.readAsDataURL(file);
                          }}
                          className="hidden"
                        />
                        <Upload size={12} className="text-stone-500" />
                        <span className="font-bold text-stone-800 text-[10px]">
                          {design.coverImage ? 'Replace Photo' : 'Upload custom Cover Photo'}
                        </span>
                      </label>
                      {design.coverImage && (
                        <button
                          onClick={() => updateDesignField('coverImage', undefined)}
                          className="text-[9px] font-bold text-red-600 hover:underline shrink-0 px-1"
                        >
                          Remove
                        </button>
                      )}
                    </div>
                  </div>

                </div>
              </div>

            </div>
          )}
        </div>
      )}

      {/* Floating emoji particle overlay removed in favor of inline SVG lotus reveal */}

      {/* HIGH-RES CARD DOWNLOAD MODAL (Bypasses all iframe sandbox restrictions) */}
      {downloadModalUrl && (
        <div className="fixed inset-0 bg-stone-950/80 backdrop-blur-md z-[99999] flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white border border-stone-200 rounded-3xl p-6 max-w-xl w-full space-y-5 shadow-2xl overflow-y-auto max-h-[90dvh]">
            <div className="flex items-center justify-between border-b border-stone-100 pb-3">
              <div className="flex items-center gap-2 text-stone-900 font-bold text-base">
                <Download size={18} className="text-amber-500" />
                <span>Your HD E-Card is Ready!</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setDownloadModalUrl(null);
                  setDownloadMeta(null);
                }}
                className="p-1.5 rounded-full hover:bg-stone-100 text-stone-500 hover:text-stone-900 transition cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {downloadMeta && (
              <div className="flex items-center justify-between gap-2 text-xs font-mono text-stone-700 bg-amber-50/80 border border-amber-200/80 px-3 py-1.5 rounded-xl">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-amber-900">{downloadMeta.ratioLabel}</span>
                  <span className="text-amber-400">•</span>
                  <span>{downloadMeta.width} × {downloadMeta.height} px HD</span>
                </div>
                <span className="font-sans font-bold text-[10px] uppercase tracking-wider text-amber-800 bg-amber-100/80 px-2 py-0.5 rounded-md">
                  {downloadMode === 'fold' ? 'Fold Spread' : downloadMode === 'cover' ? 'Front Cover' : 'Inside Card'}
                </span>
              </div>
            )}

            {/* Mode selection buttons */}
            <div className="flex items-center gap-1.5 p-1 bg-stone-100 rounded-xl">
              {[
                { id: 'fold' as const, label: 'Full 2-Page Fold Spread' },
                { id: 'cover' as const, label: 'Front Cover Only' },
                { id: 'flat' as const, label: 'Inside Card Only' }
              ].map(item => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleDownloadCardImage(item.id)}
                  disabled={isDownloadingImage}
                  className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-bold transition cursor-pointer text-center ${downloadMode === item.id
                    ? 'bg-white text-stone-900 shadow-xs border border-stone-200'
                    : 'text-stone-600 hover:text-stone-900'
                    }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <p className="text-xs text-stone-600 font-light leading-relaxed">
              Rendered in your exact <strong>{profile.name}</strong> ratio with 2x HD resolution. If auto-download was intercepted, click <strong>"Save PNG File"</strong> or long-press the image to save.
            </p>

            <div className="bg-stone-100 p-3 rounded-2xl border border-stone-200/80 flex items-center justify-center overflow-hidden">
              <img
                src={downloadModalUrl}
                alt="High-Resolution Generated PreciousWishes E-Card"
                width={downloadMeta?.width || 800}
                height={downloadMeta?.height || 600}
                loading="lazy"
                decoding="async"
                className="max-h-[50vh] object-contain rounded-xl shadow-md border border-stone-200/60"
              />
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  const newTab = window.open();
                  if (newTab) {
                    newTab.document.write(`<title>PreciousWishes Card HD</title><body style="margin:0;background:#111;display:flex;align-items:center;justify-content:center;min-height:100vh;"><img src="${downloadModalUrl}" alt="PreciousWishes Card HD" width="${downloadMeta?.width || 1200}" height="${downloadMeta?.height || 900}" loading="eager" decoding="async" style="max-width:100%;height:auto;margin:auto;" /></body>`);
                  }
                }}
                className="px-4 py-2.5 rounded-xl border border-stone-300 hover:bg-stone-100 text-stone-800 text-xs font-bold transition cursor-pointer flex items-center gap-1.5"
              >
                <ExternalLink size={14} />
                <span>Open Image in New Tab</span>
              </button>

              <a
                href={downloadModalUrl}
                download={downloadMeta?.filename || 'preciouswishes_card_hd.png'}
                className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-stone-950 text-xs font-black shadow-md transition cursor-pointer flex items-center gap-1.5"
              >
                <Download size={14} />
                <span>Save PNG File</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Interactive Cover Stamp & Custom Image Picker Modal */}
      {isEmojiPickerOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/65 backdrop-blur-xs p-4 animate-fadeIn"
          onClick={(e) => {
            e.stopPropagation();
            setIsEmojiPickerOpen(false);
          }}
        >
          <div
            className="bg-white rounded-3xl p-5 max-w-md w-full shadow-2xl border border-stone-200 text-stone-900 space-y-4 animate-scaleUp text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-stone-100 pb-3">
              <div className="flex items-center gap-2">
                <span className="text-xl">✨</span>
                <div>
                  <h4 className="text-sm font-bold font-serif text-stone-900">Cover Stamp & Seal</h4>
                  <p className="text-[11px] text-stone-500">Pick an emoji or upload your own custom small image</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsEmojiPickerOpen(false)}
                className="p-1 rounded-full text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition cursor-pointer"
                title="Close"
              >
                <X size={16} />
              </button>
            </div>

            {/* Mode Tabs: Emoji vs Custom Image */}
            <div className="flex p-1 bg-stone-100 rounded-xl gap-1">
              <button
                type="button"
                onClick={() => setStampPickerTab('emoji')}
                className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition cursor-pointer flex items-center justify-center gap-1.5 ${stampPickerTab === 'emoji'
                  ? 'bg-white text-stone-900 shadow-2xs border border-stone-200'
                  : 'text-stone-600 hover:text-stone-900'
                  }`}
              >
                <Smile size={13} className={stampPickerTab === 'emoji' ? 'text-amber-500' : 'text-stone-400'} />
                <span>Emojis & Seals</span>
              </button>
              <button
                type="button"
                onClick={() => setStampPickerTab('custom')}
                className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition cursor-pointer flex items-center justify-center gap-1.5 ${stampPickerTab === 'custom'
                  ? 'bg-white text-stone-900 shadow-2xs border border-stone-200'
                  : 'text-stone-600 hover:text-stone-900'
                  }`}
              >
                <ImageIcon size={13} className={stampPickerTab === 'custom' ? 'text-amber-500' : 'text-stone-400'} />
                <span>Custom Image Stamp</span>
              </button>
            </div>

            {stampPickerTab === 'emoji' ? (
              <>
                {/* Glowing Celebration Graphics & Wax Seals */}
                <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 max-h-56 overflow-y-auto p-1 scrollbar-thin">
                  {BESPOKE_STICKER_ASSETS.map((asset) => {
                    const isSelected = design.coverStampImage === asset.src;
                    return (
                      <button
                        key={asset.id}
                        type="button"
                        onClick={() => {
                          updateDesignField('coverStampImage', asset.src);
                          updateDesignField('coverEmoji', 'none');
                          setIsEmojiPickerOpen(false);
                        }}
                        className={`h-12 w-12 flex items-center justify-center rounded-2xl p-1.5 transition cursor-pointer ${isSelected
                          ? 'bg-amber-100 border-2 border-amber-400 scale-105 shadow-sm'
                          : 'hover:bg-stone-100 hover:scale-105 border border-stone-200/80 bg-white'
                          }`}
                        title={asset.label}
                      >
                        <img src={asset.src} alt={asset.label || "Design stamp asset"} width={32} height={32} loading="lazy" decoding="async" className="h-8 w-8 object-contain pointer-events-none" />
                      </button>
                    );
                  })}
                </div>

                {/* Custom Emoji Input & Action Buttons */}
                <div className="space-y-2 pt-2 border-t border-stone-100">
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      placeholder="Or type custom emoji (e.g. 🌻)"
                      maxLength={4}
                      className="flex-1 rounded-xl border border-stone-200 px-3 py-1.5 text-xs text-stone-800 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-400 text-center font-medium"
                      onChange={(e) => {
                        const val = e.target.value.trim();
                        if (val) {
                          updateDesignField('coverStampImage', undefined);
                          updateDesignField('coverEmoji', val);
                        }
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          setIsEmojiPickerOpen(false);
                        }
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => {
                        updateDesignField('coverEmoji', 'none');
                        updateDesignField('coverStampImage', undefined);
                        setIsEmojiPickerOpen(false);
                      }}
                      className="px-3 py-1.5 rounded-xl border border-stone-200 hover:bg-stone-100 text-[11px] font-bold text-stone-600 transition cursor-pointer shrink-0"
                    >
                      Hide Stamp
                    </button>
                  </div>
                </div>
              </>
            ) : (
              /* Custom User Image Stamp Upload Section */
              <div className="space-y-4 py-1">
                {design.coverStampImage ? (
                  <div className="flex items-center gap-3 bg-stone-50 border border-stone-200 rounded-2xl p-3">
                    <div className="h-16 w-16 rounded-xl border-2 border-white shadow overflow-hidden bg-white shrink-0">
                      <BlurUpImage src={design.coverStampImage} alt="Current stamp" aspectRatio="h-full w-full" className="h-full w-full object-cover" />
                    </div>
                    <div className="flex-1 space-y-1">
                      <p className="text-xs font-bold text-stone-800">Current Stamp Active</p>
                      <p className="text-[10px] text-stone-500">Your custom image is sealed on the 3D card cover.</p>
                      <div className="flex items-center gap-2 pt-1">
                        <label className="text-[11px] font-bold text-amber-700 hover:text-amber-800 cursor-pointer">
                          Replace
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (!file) return;
                              const r = new FileReader();
                              r.onload = async (ev) => {
                                const raw = ev.target?.result as string;
                                const compressed = await compressImageBase64(raw, 180, 0.85);
                                updateDesignField('coverStampImage', compressed);
                                updateDesignField('coverEmoji', 'custom');
                              };
                              r.readAsDataURL(file);
                            }}
                            className="hidden"
                          />
                        </label>
                        <span className="text-stone-300">•</span>
                        <button
                          type="button"
                          onClick={() => {
                            updateDesignField('coverStampImage', undefined);
                            updateDesignField('coverEmoji', '💝');
                          }}
                          className="text-[11px] font-bold text-red-600 hover:text-red-700 cursor-pointer"
                        >
                          Remove Stamp
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <label className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-amber-300 hover:border-amber-400 rounded-2xl bg-amber-50/50 hover:bg-amber-50 transition cursor-pointer text-center group">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        const r = new FileReader();
                        r.onload = async (ev) => {
                          const raw = ev.target?.result as string;
                          const compressed = await compressImageBase64(raw, 180, 0.85);
                          updateDesignField('coverStampImage', compressed);
                          updateDesignField('coverEmoji', 'custom');
                          setIsEmojiPickerOpen(false);
                        };
                        r.readAsDataURL(file);
                      }}
                      className="hidden"
                    />
                    <div className="h-10 w-10 rounded-full bg-amber-100 group-hover:scale-110 text-amber-700 flex items-center justify-center mb-2 transition">
                      <Upload size={18} />
                    </div>
                    <span className="text-xs font-bold text-amber-950">Upload Small Image Stamp</span>
                    <span className="text-[11px] text-stone-500 mt-0.5">Supports PNG, JPG, or personal photo/logo</span>
                  </label>
                )}

                {/* Quick Artistic Medallions */}
                <div className="space-y-1.5 pt-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-stone-500 font-mono">
                    Or Select An Artisan Wax Seal or Stamp
                  </label>
                  <div className="grid grid-cols-5 gap-2">
                    {[
                      { uri: BESPOKE_ASSETS_MAP.diploma_scroll, label: 'Gold Wax Seal' },
                      { uri: BESPOKE_ASSETS_MAP.love_letter, label: 'Heart Medallion' },
                      { uri: BESPOKE_ASSETS_MAP.twin_hearts, label: 'Romantic Hearts' },
                      { uri: BESPOKE_ASSETS_MAP.laurel_wreath, label: 'Victory Wreath' },
                      { uri: BESPOKE_ASSETS_MAP.radiant_sunflower, label: 'Sunlight Bloom' }
                    ].map((emblem, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => {
                          updateDesignField('coverStampImage', emblem.uri);
                          updateDesignField('coverEmoji', 'custom');
                          setIsEmojiPickerOpen(false);
                        }}
                        className="h-12 flex flex-col items-center justify-center p-1.5 rounded-xl border border-stone-200 hover:border-amber-400 hover:bg-amber-50 transition cursor-pointer"
                        title={emblem.label}
                      >
                        <img src={emblem.uri} alt={emblem.label || "Wax seal emblem"} width={32} height={32} loading="lazy" decoding="async" className="w-8 h-8 object-contain" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 3D COVER STYLE & IMAGE CUSTOMIZER MODAL */}
      {isCoverStyleOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/65 backdrop-blur-xs p-4 animate-fadeIn"
          onClick={(e) => {
            e.stopPropagation();
            setIsCoverStyleOpen(false);
          }}
        >
          <div
            className="bg-white rounded-3xl p-6 max-w-lg w-full shadow-2xl border border-stone-200 text-stone-900 space-y-5 animate-scaleUp text-left max-h-[90dvh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-stone-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center">
                  <Palette size={16} />
                </div>
                <div>
                  <h4 className="text-sm font-bold font-serif text-stone-900">3D Envelope & Cover Style</h4>
                  <p className="text-[11px] text-stone-500">Customize coat colors, full-bleed images, and stamps in 3D</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsCoverStyleOpen(false)}
                className="p-1 rounded-full text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition cursor-pointer"
                title="Close"
              >
                <X size={16} />
              </button>
            </div>

            {/* 1. Cover Color Presets */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-[10px] uppercase tracking-wider font-bold text-stone-500 font-mono">
                  Cover Color Coat & Presets
                </label>
                <div className="flex items-center gap-1.5">
                  <input
                    type="color"
                    value={design.coverColor || '#fb7185'}
                    onChange={(e) => {
                      updateDesignField('coverColor', e.target.value);
                      updateDesignField('coverGradient', undefined);
                    }}
                    className="w-5 h-5 rounded cursor-pointer border border-stone-200 p-0"
                    title="Custom Color"
                  />
                  <span className="text-[10px] font-mono text-stone-500">{design.coverColor || '#fb7185'}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {[
                  { name: 'Peach Blush', base: '#fb7185', grad: 'linear-gradient(135deg, #f43f5e, #fda4af)' },
                  { name: 'Sage Green', base: '#86efac', grad: 'linear-gradient(135deg, #15803d, #86efac)' },
                  { name: 'Warm Terracotta', base: '#f97316', grad: 'linear-gradient(135deg, #c2410c, #fed7aa)' },
                  { name: 'Royal Navy', base: '#1e3a8a', grad: 'linear-gradient(135deg, #0f172a, #1e3a8a)' },
                  { name: 'Velvet Wine', base: '#881337', grad: 'linear-gradient(135deg, #4c0519, #9f1239)' },
                  { name: 'Midnight Onyx', base: '#1c1917', grad: 'linear-gradient(135deg, #0c0a09, #292524)' },
                  { name: 'Lavender Amethyst', base: '#bf5af2', grad: 'linear-gradient(135deg, #6c25aa, #dfb5fa)' },
                  { name: 'Amber Gold', base: '#f59e0b', grad: 'linear-gradient(135deg, #b45309, #fde047)' },
                  { name: 'Rose Gold', base: '#e11d48', grad: 'linear-gradient(135deg, #be123c, #fecdd3)' }
                ].map((preset, idx) => {
                  const isSelected = coverBgColor === preset.base;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        updateDesignField('coverColor', preset.base);
                        updateDesignField('coverGradient', preset.grad);
                      }}
                      className={`h-9 px-3 rounded-xl border text-[11px] font-bold text-white shadow-2xs flex items-center justify-between transition cursor-pointer ${isSelected ? 'ring-2 ring-amber-500 border-white scale-[1.02]' : 'border-stone-200/50 hover:scale-[1.01]'
                        }`}
                      style={{ background: preset.grad }}
                    >
                      <span className="truncate drop-shadow-xs">{preset.name}</span>
                      {isSelected && <Check size={13} className="text-white shrink-0 drop-shadow-xs" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Cover Background Image & Art */}
            <div className="space-y-2 pt-2 border-t border-stone-100">
              <label className="text-[10px] uppercase tracking-wider font-bold text-stone-500 font-mono">
                Cover Art & Background Photo
              </label>

              <div className="flex items-center gap-2">
                <label className="flex-1 flex items-center justify-center gap-2 rounded-xl border border-dashed border-stone-300 hover:border-amber-400 bg-stone-50 hover:bg-amber-50/50 p-2.5 text-center cursor-pointer transition">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      const r = new FileReader();
                      r.onload = async (ev) => {
                        const raw = ev.target?.result as string;
                        const compressed = await compressImageBase64(raw, 800, 0.85);
                        updateDesignField('coverImage', compressed);
                      };
                      r.readAsDataURL(file);
                    }}
                    className="hidden"
                  />
                  <Upload size={14} className="text-amber-700" />
                  <span className="text-xs font-bold text-stone-800">
                    {design.coverImage ? 'Replace Cover Image' : 'Upload Cover Photo / Art'}
                  </span>
                </label>

                {design.coverImage && (
                  <button
                    type="button"
                    onClick={() => updateDesignField('coverImage', undefined)}
                    className="px-3 py-2 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 text-xs font-bold transition cursor-pointer shrink-0"
                  >
                    Remove
                  </button>
                )}
              </div>

              {design.coverImage && (
                <div className="flex items-center gap-2 pt-1">
                  <label className="flex items-center gap-2 text-xs font-bold text-stone-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={!!design.coverImageFull}
                      onChange={(e) => updateDesignField('coverImageFull', e.target.checked)}
                      className="rounded border-stone-300 text-amber-500 focus:ring-amber-400"
                    />
                    <span>Full-bleed Cover Art (stretch across entire card face)</span>
                  </label>
                </div>
              )}
            </div>

            {/* 3. Cover Texture Patterns */}
            <div className="space-y-2 pt-2 border-t border-stone-100">
              <label className="text-[10px] uppercase tracking-wider font-bold text-stone-500 font-mono">
                Cover Texture Pattern
              </label>
              <div className="flex gap-2">
                {[
                  { id: 'none', label: 'Plain Surface' },
                  { id: 'stars', label: 'Starry Sky' },
                  { id: 'stripes', label: 'Classic Stripes' }
                ].map((pat) => (
                  <button
                    key={pat.id}
                    type="button"
                    onClick={() => updateDesignField('coverPattern', pat.id === 'none' ? undefined : pat.id)}
                    className={`flex-1 py-1.5 px-2 rounded-xl border text-xs font-bold transition cursor-pointer text-center ${(design.coverPattern || 'none') === pat.id
                      ? 'border-amber-500 bg-amber-50 text-amber-900 shadow-2xs'
                      : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-50'
                      }`}
                  >
                    {pat.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 4. Cover Stamp / Seal Launcher */}
            <div className="space-y-2 pt-2 border-t border-stone-100">
              <div className="flex items-center justify-between">
                <label className="text-[10px] uppercase tracking-wider font-bold text-stone-500 font-mono">
                  Cover Stamp / Seal
                </label>
                <button
                  type="button"
                  onClick={() => setIsEmojiPickerOpen(true)}
                  className="text-xs font-bold text-amber-700 hover:text-amber-800 cursor-pointer"
                >
                  Change Stamp & Upload Image →
                </button>
              </div>

              <div className="flex items-center gap-3 bg-stone-50 p-2.5 rounded-xl border border-stone-200">
                {design.coverStampImage ? (
                  <div className="h-10 w-10 rounded-xl overflow-hidden border border-white shadow-xs shrink-0">
                    <BlurUpImage src={design.coverStampImage} alt="Stamp" aspectRatio="h-full w-full" className="h-full w-full object-cover" />
                  </div>
                ) : (
                  <div className="h-10 w-10 rounded-xl bg-white flex items-center justify-center text-xl shadow-xs border border-stone-200 shrink-0">
                    {design.coverEmoji !== 'none' ? (design.coverEmoji || '💝') : '—'}
                  </div>
                )}
                <div className="flex-1 text-xs">
                  <span className="font-bold text-stone-800">
                    {design.coverStampImage ? 'Custom Photo Stamp' : design.coverEmoji !== 'none' ? `Emoji Stamp: ${design.coverEmoji || '💝'}` : 'Stamp Hidden'}
                  </span>
                  <p className="text-[10px] text-stone-500">Rendered at the center of your 3D card.</p>
                </div>
              </div>
            </div>

            {/* 5. Cover Titles */}
            <div className="space-y-2 pt-2 border-t border-stone-100">
              <label className="text-[10px] uppercase tracking-wider font-bold text-stone-500 font-mono">
                Cover Titles
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input
                  type="text"
                  placeholder="Cover Title (e.g. A Special Gift)"
                  value={design.coverTitle || ''}
                  onChange={(e) => updateDesignField('coverTitle', e.target.value)}
                  className="rounded-xl border border-stone-200 px-3 py-2 text-xs focus:ring-2 focus:ring-amber-400 focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="Subtitle (e.g. Click to reveal...)"
                  value={design.coverSubtitle || ''}
                  onChange={(e) => updateDesignField('coverSubtitle', e.target.value)}
                  className="rounded-xl border border-stone-200 px-3 py-2 text-xs focus:ring-2 focus:ring-amber-400 focus:outline-none"
                />
              </div>
            </div>

            {/* Footer Buttons */}
            <div className="flex items-center justify-between pt-2 border-t border-stone-100">
              <button
                type="button"
                onClick={() => handleDownloadCardImage('fold')}
                className="px-3.5 py-2 rounded-xl border border-stone-200 hover:bg-stone-50 text-stone-700 text-xs font-bold transition cursor-pointer flex items-center gap-1.5"
              >
                <Download size={13} />
                <span>Export Snapshot</span>
              </button>

              <button
                type="button"
                onClick={() => setIsCoverStyleOpen(false)}
                className="px-5 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold transition cursor-pointer shadow-xs"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
