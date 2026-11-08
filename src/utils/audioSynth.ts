// Web Audio API Procedural Music Synthesizer
// Elegant note compositions, custom instrument oscillators, and stable scheduling.

export type SynthInstrument = 'celeste' | 'chime' | 'ambient' | 'arcade' | 'flute' | 'violin';

export interface SynthNote {
  note: string;
  duration: number; // in beats (e.g., 1 is a quarter note, 0.5 is eighth, etc.)
}

const NOTE_MAP: Record<string, number> = {
  'C': 0, 'C#': 1, 'D': 2, 'D#': 3, 'E': 4, 'F': 5, 'F#': 6, 'G': 7, 'G#': 8, 'A': 9, 'A#': 10, 'B': 11
};

export function noteToFreq(noteStr: string): number {
  if (!noteStr || noteStr === 'REST' || noteStr === 'R') return 0;
  
  const match = noteStr.match(/^([A-G]#?)(\d)$/);
  if (!match) return 0;
  
  const name = match[1];
  const octave = parseInt(match[2], 10);
  const semitone = NOTE_MAP[name];
  
  // Midi note number: C4 is 60.
  const midi = 12 * (octave + 1) + semitone;
  return 440 * Math.pow(2, (midi - 69) / 12);
}

// Composition Sequences & Orchestral Arrangement
export interface MelodyTrack {
  title: string;
  bpm: number;
  orchestration: string;
  instruments: string[];
  notes: SynthNote[];
}

export const MELODIES: Record<string, MelodyTrack> = {
  birthday: {
    title: 'Happy Birthday to You',
    bpm: 120,
    orchestration: 'Chamber Orchestra & Music Box',
    instruments: ['Music Box Celeste', 'Grand Piano Chords', 'Bowed Chamber Cello', 'Acoustic Harp'],
    notes: [
      { note: 'C4', duration: 0.5 }, { note: 'C4', duration: 0.5 },
      { note: 'D4', duration: 1.0 }, { note: 'C4', duration: 1.0 },
      { note: 'F4', duration: 1.0 }, { note: 'E4', duration: 2.0 },
      
      { note: 'C4', duration: 0.5 }, { note: 'C4', duration: 0.5 },
      { note: 'D4', duration: 1.0 }, { note: 'C4', duration: 1.0 },
      { note: 'G4', duration: 1.0 }, { note: 'F4', duration: 2.0 },
      
      { note: 'C4', duration: 0.5 }, { note: 'C4', duration: 0.5 },
      { note: 'C5', duration: 1.0 }, { note: 'A4', duration: 1.0 },
      { note: 'F4', duration: 1.0 }, { note: 'E4', duration: 1.0 }, { note: 'D4', duration: 2.0 },
      
      { note: 'A#4', duration: 0.5 }, { note: 'A#4', duration: 0.5 },
      { note: 'A4', duration: 1.0 }, { note: 'F4', duration: 1.0 },
      { note: 'G4', duration: 1.0 }, { note: 'F4', duration: 2.5 },
      { note: 'REST', duration: 1.0 }
    ]
  },
  christmas: {
    title: 'Jingle Bells Sparkle',
    bpm: 140,
    orchestration: 'Holiday Philharmonic & Sleigh Chimes',
    instruments: ['Sleigh Glockenspiel', 'Tubular Bells', 'Grand Piano', 'Double Bass'],
    notes: [
      { note: 'E4', duration: 1.0 }, { note: 'E4', duration: 1.0 }, { note: 'E4', duration: 2.0 },
      { note: 'E4', duration: 1.0 }, { note: 'E4', duration: 1.0 }, { note: 'E4', duration: 2.0 },
      { note: 'E4', duration: 1.0 }, { note: 'G4', duration: 1.0 }, { note: 'C4', duration: 1.5 }, { note: 'D4', duration: 0.5 },
      { note: 'E4', duration: 4.0 },
      { note: 'F4', duration: 1.0 }, { note: 'F4', duration: 1.0 }, { note: 'F4', duration: 1.5 }, { note: 'F4', duration: 0.5 },
      { note: 'F4', duration: 1.0 }, { note: 'E4', duration: 1.0 }, { note: 'E4', duration: 1.0 }, { note: 'E4', duration: 0.5 }, { note: 'E4', duration: 0.5 },
      { note: 'E4', duration: 1.0 }, { note: 'D4', duration: 1.0 }, { note: 'D4', duration: 1.0 }, { note: 'E4', duration: 1.0 },
      { note: 'D4', duration: 2.0 }, { note: 'G4', duration: 2.0 },
      { note: 'REST', duration: 1.0 }
    ]
  },
  halloween: {
    title: 'Spooky Haunted Eve (Gothic Chimes)',
    bpm: 105,
    orchestration: 'Cathedral Pipe Organ & Gothic Celesta',
    instruments: ['Cathedral Pipe Organ', 'Glass Celesta', 'Minor Chamber Strings', 'Sub Drone'],
    notes: [
      { note: 'D4', duration: 1.0 }, { note: 'F4', duration: 1.0 }, { note: 'A4', duration: 1.0 }, { note: 'G#4', duration: 1.5 },
      { note: 'E4', duration: 0.5 }, { note: 'F4', duration: 2.0 },
      { note: 'D4', duration: 1.0 }, { note: 'F4', duration: 1.0 }, { note: 'G#4', duration: 1.0 }, { note: 'A4', duration: 1.5 },
      { note: 'D5', duration: 0.5 }, { note: 'C#5', duration: 2.0 },
      { note: 'D5', duration: 1.0 }, { note: 'A#4', duration: 1.0 }, { note: 'A4', duration: 1.0 }, { note: 'F4', duration: 1.0 },
      { note: 'D#4', duration: 1.5 }, { note: 'D4', duration: 2.5 },
      { note: 'REST', duration: 1.0 }
    ]
  },
  wedding: {
    title: 'Pachelbel Canon in D (Serene)',
    bpm: 75,
    orchestration: 'Royal Chamber Strings & Concert Harp',
    instruments: ['Concert Harp Arpeggios', 'Lyrical Violin', 'Chamber Cello', 'Grand Piano'],
    notes: [
      { note: 'F#4', duration: 2.0 }, { note: 'E4', duration: 2.0 },
      { note: 'D4', duration: 2.0 }, { note: 'C#4', duration: 2.0 },
      { note: 'B3', duration: 2.0 }, { note: 'A3', duration: 2.0 },
      { note: 'B3', duration: 2.0 }, { note: 'C#4', duration: 2.0 },
      
      { note: 'F#5', duration: 2.0 }, { note: 'E5', duration: 2.0 },
      { note: 'D5', duration: 2.0 }, { note: 'C#5', duration: 2.0 },
      { note: 'B4', duration: 2.0 }, { note: 'A4', duration: 2.0 },
      { note: 'B4', duration: 2.0 }, { note: 'C#5', duration: 2.0 },
      { note: 'REST', duration: 1.0 }
    ]
  },
  anniversary: {
    title: 'Clair de Lune (Romance)',
    bpm: 70,
    orchestration: 'Romantic Piano & Moonlit Strings',
    instruments: ['Concert Grand Piano', 'Chamber Cello', 'Warm Flute', 'Music Box Bells'],
    notes: [
      { note: 'G#4', duration: 1.5 }, { note: 'F4', duration: 0.5 }, { note: 'D#4', duration: 2.0 },
      { note: 'A#4', duration: 1.5 }, { note: 'G#4', duration: 0.5 }, { note: 'F#4', duration: 2.0 },
      { note: 'C5', duration: 2.0 }, { note: 'A#4', duration: 2.0 },
      { note: 'G#4', duration: 4.0 },
      
      { note: 'G#5', duration: 1.5 }, { note: 'F5', duration: 0.5 }, { note: 'D#5', duration: 2.0 },
      { note: 'A#5', duration: 1.5 }, { note: 'G#5', duration: 0.5 }, { note: 'F#5', duration: 2.0 },
      { note: 'C6', duration: 2.0 }, { note: 'A#5', duration: 2.0 },
      { note: 'G#5', duration: 4.0 },
      { note: 'REST', duration: 1.0 }
    ]
  },
  congratulations: {
    title: 'Beethoven Ode to Joy',
    bpm: 125,
    orchestration: 'Symphonic Fanfare & Celebration Bells',
    instruments: ['Orchestral Fanfare Horns', 'Celebration Glockenspiel', 'Grand Piano', 'Timpani'],
    notes: [
      { note: 'E4', duration: 1.0 }, { note: 'E4', duration: 1.0 }, { note: 'F4', duration: 1.0 }, { note: 'G4', duration: 1.0 },
      { note: 'G4', duration: 1.0 }, { note: 'F4', duration: 1.0 }, { note: 'E4', duration: 1.0 }, { note: 'D4', duration: 1.0 },
      { note: 'C4', duration: 1.0 }, { note: 'C4', duration: 1.0 }, { note: 'D4', duration: 1.0 }, { note: 'E4', duration: 1.0 },
      { note: 'E4', duration: 1.5 }, { note: 'D4', duration: 0.5 }, { note: 'D4', duration: 2.0 },
      
      { note: 'E4', duration: 1.0 }, { note: 'E4', duration: 1.0 }, { note: 'F4', duration: 1.0 }, { note: 'G4', duration: 1.0 },
      { note: 'G4', duration: 1.0 }, { note: 'F4', duration: 1.0 }, { note: 'E4', duration: 1.0 }, { note: 'D4', duration: 1.0 },
      { note: 'C4', duration: 1.0 }, { note: 'C4', duration: 1.0 }, { note: 'D4', duration: 1.0 }, { note: 'E4', duration: 1.0 },
      { note: 'D4', duration: 1.5 }, { note: 'C4', duration: 0.5 }, { note: 'C4', duration: 2.0 },
      { note: 'REST', duration: 1.0 }
    ]
  },
  getwell: {
    title: 'Gymnopédie No. 1 (Therapeutic)',
    bpm: 65,
    orchestration: 'Therapeutic Concert Harp & Cellos',
    instruments: ['Healing Concert Harp', 'Felt Upright Piano', 'Bowed Cello', 'Wooden Flute'],
    notes: [
      { note: 'F#4', duration: 3.0 }, { note: 'A4', duration: 3.0 }, { note: 'G5', duration: 6.0 },
      { note: 'F#4', duration: 3.0 }, { note: 'A4', duration: 3.0 }, { note: 'E5', duration: 6.0 },
      { note: 'D4', duration: 3.0 }, { note: 'F#4', duration: 3.0 }, { note: 'C#5', duration: 6.0 },
      { note: 'B3', duration: 3.0 }, { note: 'D4', duration: 3.0 }, { note: 'F#4', duration: 3.0 }, { note: 'A4', duration: 3.0 },
      { note: 'G4', duration: 6.0 },
      { note: 'REST', duration: 1.0 }
    ]
  },
  goodluck: {
    title: 'Bright Morning Hope',
    bpm: 110,
    orchestration: 'Bright Morning Chimes & Folk Strings',
    instruments: ['Bright Music Box', 'Grand Piano Chords', 'Acoustic Cello', 'Morning Chimes'],
    notes: [
      { note: 'C4', duration: 1.0 }, { note: 'E4', duration: 1.0 }, { note: 'G4', duration: 1.0 }, { note: 'C5', duration: 1.0 },
      { note: 'E5', duration: 2.0 }, { note: 'D5', duration: 1.0 }, { note: 'C5', duration: 1.0 },
      { note: 'A4', duration: 2.0 }, { note: 'C5', duration: 2.0 },
      { note: 'G4', duration: 4.0 },
      
      { note: 'F4', duration: 1.0 }, { note: 'A4', duration: 1.0 }, { note: 'C5', duration: 1.0 }, { note: 'F5', duration: 1.0 },
      { note: 'E5', duration: 2.0 }, { note: 'D5', duration: 1.0 }, { note: 'C5', duration: 1.0 },
      { note: 'D5', duration: 4.0 },
      { note: 'REST', duration: 1.0 }
    ]
  },
  thankyou: {
    title: 'Warm Sweet Gratitude',
    bpm: 85,
    orchestration: 'Spanish Classical Guitar & Washi Flute',
    instruments: ['Nylon Fingerstyle Guitar', 'Music Box Celeste', 'Chamber Cello', 'Soft Flute'],
    notes: [
      { note: 'G4', duration: 1.5 }, { note: 'E4', duration: 0.5 }, { note: 'C4', duration: 2.0 },
      { note: 'A4', duration: 1.5 }, { note: 'F4', duration: 0.5 }, { note: 'D4', duration: 2.0 },
      { note: 'B4', duration: 1.5 }, { note: 'G4', duration: 0.5 }, { note: 'E4', duration: 2.0 },
      { note: 'C5', duration: 4.0 },
      
      { note: 'C5', duration: 1.0 }, { note: 'D5', duration: 1.0 }, { note: 'E5', duration: 2.0 },
      { note: 'F5', duration: 1.0 }, { note: 'E5', duration: 1.0 }, { note: 'D5', duration: 2.0 },
      { note: 'C5', duration: 4.0 },
      { note: 'REST', duration: 1.0 }
    ]
  },
  graduation: {
    title: 'Pomp and Circumstance',
    bpm: 80,
    orchestration: 'Ceremonial Brass & Philharmonic Strings',
    instruments: ['Regal Brass Fanfare', 'Grand Piano', 'Bowed Double Bass', 'Orchestral Chimes'],
    notes: [
      { note: 'G4', duration: 2.0 }, { note: 'F#4', duration: 1.0 }, { note: 'G4', duration: 1.0 },
      { note: 'A4', duration: 3.0 }, { note: 'E4', duration: 1.0 },
      { note: 'F#4', duration: 2.0 }, { note: 'D4', duration: 2.0 },
      { note: 'G4', duration: 4.0 },
      
      { note: 'B4', duration: 2.0 }, { note: 'A4', duration: 1.0 }, { note: 'B4', duration: 1.0 },
      { note: 'C5', duration: 3.0 }, { note: 'G4', duration: 1.0 },
      { note: 'A4', duration: 2.0 }, { note: 'F#4', duration: 2.0 },
      { note: 'G4', duration: 4.0 },
      { note: 'REST', duration: 1.0 }
    ]
  },
  lofi: {
    title: 'Lofi Chill Lullaby',
    bpm: 75,
    orchestration: 'Warm Lofi Keys & Vinyl Bass',
    instruments: ['Felt Upright Piano', 'Deep Upright Bass', 'Soft Chimes', 'Mellow Flute'],
    notes: [
      { note: 'C4', duration: 2.0 }, { note: 'E4', duration: 2.0 }, { note: 'G4', duration: 2.0 }, { note: 'B4', duration: 2.0 },
      { note: 'A4', duration: 2.0 }, { note: 'C5', duration: 2.0 }, { note: 'E5', duration: 2.0 }, { note: 'G5', duration: 2.0 },
      { note: 'F4', duration: 2.0 }, { note: 'A4', duration: 2.0 }, { note: 'C5', duration: 2.0 }, { note: 'E5', duration: 2.0 },
      { note: 'G4', duration: 2.0 }, { note: 'B4', duration: 2.0 }, { note: 'D5', duration: 2.0 }, { note: 'F#5', duration: 2.0 },
      { note: 'REST', duration: 1.0 }
    ]
  },
  acoustic: {
    title: 'Acoustic Sunrise Folk',
    bpm: 95,
    orchestration: 'Acoustic Sunrise Guitar & Folk Cello',
    instruments: ['Acoustic Folk Guitar', 'Chamber Cello', 'Warm Flute', 'Light Chimes'],
    notes: [
      { note: 'G3', duration: 1.0 }, { note: 'D4', duration: 1.0 }, { note: 'G4', duration: 1.0 }, { note: 'B4', duration: 1.0 },
      { note: 'D5', duration: 2.0 }, { note: 'B4', duration: 1.0 }, { note: 'G4', duration: 1.0 },
      { note: 'C4', duration: 1.0 }, { note: 'E4', duration: 1.0 }, { note: 'G4', duration: 1.0 }, { note: 'C5', duration: 1.0 },
      { note: 'E5', duration: 2.0 }, { note: 'C5', duration: 1.0 }, { note: 'G4', duration: 1.0 },
      { note: 'REST', duration: 1.0 }
    ]
  },
  piano: {
    title: 'Romantic Piano Romance',
    bpm: 68,
    orchestration: 'Concert Grand Solo & Chamber Strings',
    instruments: ['Concert Grand Piano', 'Chamber Cello', 'Ambient Violin Pad'],
    notes: [
      { note: 'F#4', duration: 2.0 }, { note: 'A4', duration: 1.0 }, { note: 'C#5', duration: 1.0 }, { note: 'E5', duration: 4.0 },
      { note: 'D5', duration: 2.0 }, { note: 'F#5', duration: 2.0 }, { note: 'A5', duration: 4.0 },
      { note: 'G#5', duration: 2.0 }, { note: 'E5', duration: 2.0 }, { note: 'C#5', duration: 4.0 },
      { note: 'B4', duration: 2.0 }, { note: 'G#4', duration: 2.0 }, { note: 'E4', duration: 4.0 },
      { note: 'REST', duration: 1.0 }
    ]
  },
  ocean: {
    title: 'Gentle Ocean Harp & Waves',
    bpm: 60,
    orchestration: 'Gentle Ocean Harp & Ambient Waves',
    instruments: ['Concert Harp', 'Ambient Flute Pad', 'Warm Sub-Bass', 'Crystal Celesta'],
    notes: [
      { note: 'C4', duration: 1.0 }, { note: 'E4', duration: 1.0 }, { note: 'G4', duration: 1.0 }, { note: 'B4', duration: 1.0 },
      { note: 'D5', duration: 1.0 }, { note: 'F#5', duration: 1.0 }, { note: 'A5', duration: 2.0 },
      { note: 'G5', duration: 2.0 }, { note: 'E5', duration: 2.0 }, { note: 'C5', duration: 4.0 },
      { note: 'REST', duration: 1.0 }
    ]
  },
  festive: {
    title: 'Festive Celebration Chimes',
    bpm: 130,
    orchestration: 'Festive Celebration Brass & Bells',
    instruments: ['Celebration Chimes', 'Grand Piano Chords', 'Double Bass', 'Glockenspiel'],
    notes: [
      { note: 'C5', duration: 1.0 }, { note: 'C5', duration: 0.5 }, { note: 'D5', duration: 0.5 }, { note: 'E5', duration: 1.0 }, { note: 'C5', duration: 1.0 },
      { note: 'E5', duration: 1.0 }, { note: 'C5', duration: 1.0 }, { note: 'E5', duration: 2.0 },
      { note: 'G5', duration: 2.0 }, { note: 'F5', duration: 1.0 }, { note: 'E5', duration: 1.0 }, { note: 'D5', duration: 2.0 },
      { note: 'REST', duration: 1.0 }
    ]
  },
  deepawali: {
    title: 'Sacred Diwali Raag of Lights',
    bpm: 96,
    orchestration: 'Classical Sitar & Tanpura Raag Ensemble',
    instruments: ['Plucked Sitar with Jawari Buzz', 'Resonant Tanpura Drone', 'Warm Harmonium', 'Bowed Cello'],
    notes: [
      { note: 'C4', duration: 1.5 }, { note: 'D4', duration: 0.5 }, { note: 'E4', duration: 1.0 }, { note: 'G4', duration: 1.0 },
      { note: 'A4', duration: 2.0 }, { note: 'C5', duration: 2.0 }, { note: 'D5', duration: 2.0 },
      { note: 'C5', duration: 1.5 }, { note: 'A4', duration: 0.5 }, { note: 'G4', duration: 2.0 },
      { note: 'E4', duration: 1.5 }, { note: 'D4', duration: 0.5 }, { note: 'C4', duration: 3.0 },
      { note: 'REST', duration: 1.0 }
    ]
  },
  diwali: {
    title: 'Auspicious Diwali Diyas',
    bpm: 96,
    orchestration: 'Auspicious Sitar, Tanpura & Golden Chimes',
    instruments: ['Plucked Sitar with Jawari Buzz', 'Resonant Tanpura Drone', 'Warm Harmonium', 'Bowed Cello'],
    notes: [
      { note: 'C4', duration: 1.5 }, { note: 'D4', duration: 0.5 }, { note: 'E4', duration: 1.0 }, { note: 'G4', duration: 1.0 },
      { note: 'A4', duration: 2.0 }, { note: 'C5', duration: 2.0 }, { note: 'D5', duration: 2.0 },
      { note: 'C5', duration: 1.5 }, { note: 'A4', duration: 0.5 }, { note: 'G4', duration: 2.0 },
      { note: 'E4', duration: 1.5 }, { note: 'D4', duration: 0.5 }, { note: 'C4', duration: 3.0 },
      { note: 'REST', duration: 1.0 }
    ]
  }
};

// Procedural Audio Engine representation
export class MelodicSynthesizer {
  private ctx: AudioContext | null = null;
  private rootGain: GainNode | null = null;
  private isSynthesizing: boolean = false;

  // Realistic Acoustic Processing Chain
  private busInput: GainNode | null = null;
  private reverbNode: ConvolverNode | null = null;
  private wetGain: GainNode | null = null;
  private dryGain: GainNode | null = null;
  private compressorNode: DynamicsCompressorNode | null = null;
  private warmthFilter: BiquadFilterNode | null = null;
  
  public getAudioContext(): AudioContext | null {
    return this.ctx;
  }

  public getRootGain(): GainNode | null {
    return this.rootGain;
  }

  public getBusInput(): GainNode | null {
    return this.busInput || this.rootGain;
  }
  
  private bpm: number = 100;
  private notes: SynthNote[] = [];
  private currentNoteIndex: number = 0;
  private nextNoteTime: number = 0;
  private timerId: any = null;
  
  private activeInstrument: SynthInstrument = 'celeste';
  private masterVolume: number = 0.5;
  private onNoteTriggerCallback?: (noteName: string, durationMs: number) => void;

  // Multi-Instrument Ensemble State
  private currentOccasion: string = 'birthday';
  private ensembleMode: boolean = true;
  private noteCounter: number = 0;

  public setEnsembleMode(enabled: boolean): void {
    this.ensembleMode = enabled;
  }

  public getEnsembleMode(): boolean {
    return this.ensembleMode;
  }

  public getCurrentOccasion(): string {
    return this.currentOccasion;
  }

  constructor() {}

  // Generate procedural stereo acoustic room impulse response for realistic spatial reverberation
  private createImpulseResponse(ctx: AudioContext, duration = 1.6, decay = 2.4): AudioBuffer {
    const sampleRate = ctx.sampleRate;
    const length = Math.floor(sampleRate * duration);
    const impulse = ctx.createBuffer(2, length, sampleRate);
    const left = impulse.getChannelData(0);
    const right = impulse.getChannelData(1);

    for (let i = 0; i < length; i++) {
      const t = i / length;
      const n = Math.exp(-t * decay);
      // High-frequency damping simulates physical wooden/stone hall absorption
      const damp = 1 - t * 0.55;
      left[i] = (Math.random() * 2 - 1) * n * damp;
      right[i] = (Math.random() * 2 - 1) * n * damp;
    }
    return impulse;
  }

  // Initialize browser AudioContext lazily after user interaction to bypass browser block rules safely
  private initContext() {
    if (!this.ctx) {
      const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
      this.ctx = new AudioCtxClass();
      
      // Main gain
      this.rootGain = this.ctx.createGain();
      this.rootGain.gain.setValueAtTime(this.masterVolume, this.ctx.currentTime);
      this.rootGain.connect(this.ctx.destination);

      // Acoustic bus input (splits into dry + wet spatial room paths)
      this.busInput = this.ctx.createGain();

      // Master warm compressor (soft analog leveling)
      this.compressorNode = this.ctx.createDynamicsCompressor();
      this.compressorNode.threshold.setValueAtTime(-18, this.ctx.currentTime);
      this.compressorNode.knee.setValueAtTime(24, this.ctx.currentTime);
      this.compressorNode.ratio.setValueAtTime(3.2, this.ctx.currentTime);
      this.compressorNode.attack.setValueAtTime(0.005, this.ctx.currentTime);
      this.compressorNode.release.setValueAtTime(0.25, this.ctx.currentTime);

      // Warm analog low-pass shaping to remove digital harshness
      this.warmthFilter = this.ctx.createBiquadFilter();
      this.warmthFilter.type = 'lowpass';
      this.warmthFilter.frequency.setValueAtTime(7500, this.ctx.currentTime);
      this.warmthFilter.Q.setValueAtTime(0.7, this.ctx.currentTime);

      // Convolver reverb
      try {
        this.reverbNode = this.ctx.createConvolver();
        this.reverbNode.buffer = this.createImpulseResponse(this.ctx, 1.8, 2.4);

        this.wetGain = this.ctx.createGain();
        this.wetGain.gain.setValueAtTime(0.26, this.ctx.currentTime); // 26% realistic room resonance

        this.dryGain = this.ctx.createGain();
        this.dryGain.gain.setValueAtTime(0.85, this.ctx.currentTime);

        // Dry path
        this.busInput.connect(this.dryGain);
        this.dryGain.connect(this.compressorNode);

        // Wet reverb path
        this.busInput.connect(this.reverbNode);
        this.reverbNode.connect(this.wetGain);
        this.wetGain.connect(this.compressorNode);

        // Output chain: compressor -> warmthFilter -> rootGain -> destination
        this.compressorNode.connect(this.warmthFilter);
        this.warmthFilter.connect(this.rootGain);
      } catch {
        // Fallback if convolver fails on old browser
        this.busInput.connect(this.rootGain);
      }
    }
    
    // Resume context if paused by browser autoplay security guard rails
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public setVolume(vol: number) {
    this.masterVolume = Math.max(0, Math.min(1, vol));
    if (this.ctx && this.rootGain) {
      this.rootGain.gain.setValueAtTime(this.masterVolume, this.ctx.currentTime);
    }
  }

  public setInstrument(inst: SynthInstrument) {
    this.activeInstrument = inst;
  }

  public setOnNoteTrigger(cb: (noteName: string, durationMs: number) => void) {
    this.onNoteTriggerCallback = cb;
  }

  public playMelody(occasionId: string, instrument: SynthInstrument = 'celeste') {
    this.initContext();
    this.stop(); // Clear any existing scheduler loop
    
    this.currentOccasion = occasionId;
    this.noteCounter = 0;

    const composition = MELODIES[occasionId] || MELODIES.birthday;
    this.bpm = composition.bpm;
    this.notes = composition.notes;
    this.activeInstrument = instrument;
    
    this.currentNoteIndex = 0;
    this.isSynthesizing = true;
    
    if (this.ctx) {
      this.nextNoteTime = this.ctx.currentTime + 0.1;
      this.schedulerLoop();
    }
  }

  // Stable Web Audio scheduler loop avoiding drifting using lookahead
  private schedulerLoop() {
    if (!this.isSynthesizing || !this.ctx) return;

    const scheduleAheadTime = 0.15; // Schedule 150ms ahead
    const lookaheadInterval = 40; // Poll every 40ms

    while (this.nextNoteTime < this.ctx.currentTime + scheduleAheadTime) {
      this.scheduleNextNote(this.nextNoteTime);
      this.advanceNote();
    }

    this.timerId = setTimeout(() => this.schedulerLoop(), lookaheadInterval);
  }

  private advanceNote() {
    if (this.notes.length === 0) return;
    
    const currentNote = this.notes[this.currentNoteIndex];
    const beatDuration = 60.0 / this.bpm; // duration of 1 beat in seconds
    const durationSeconds = currentNote.duration * beatDuration;
    
    this.nextNoteTime += durationSeconds;
    
    // Infinite loopable compositions
    this.currentNoteIndex = (this.currentNoteIndex + 1) % this.notes.length;
  }

  private scheduleNextNote(time: number) {
    if (!this.ctx || !this.rootGain || this.notes.length === 0) return;
    
    const currentNote = this.notes[this.currentNoteIndex];
    if (currentNote.note === 'REST' || currentNote.note === 'R') {
      return;
    }

    const freq = noteToFreq(currentNote.note);
    if (freq <= 0) return;

    const beatDuration = 60.0 / this.bpm;
    const durationSeconds = currentNote.duration * beatDuration;

    // Trigger visual note effects if callback is attached
    if (this.onNoteTriggerCallback) {
      // Call relative callback in next JS tick
      setTimeout(() => {
        if (this.isSynthesizing) {
          this.onNoteTriggerCallback?.(currentNote.note, durationSeconds * 1000);
        }
      }, Math.max(0, (time - this.ctx!.currentTime) * 1000));
    }

    this.noteCounter++;
    const isDownbeat = (this.noteCounter % 3 === 1) || (currentNote.duration >= 2.0);

    // 1. Primary Lead Voice (Celeste / Metal Bell / Ambient Flute)
    this.triggerOscillator(freq, time, durationSeconds);

    // 2. Multi-Instrument Acoustic Ensemble Layers
    if (this.ensembleMode) {
      // 2a. Grand Piano Harmony Chords
      this.triggerPianoAccompaniment(freq, time, durationSeconds, isDownbeat);

      // 2b. Bowed Chamber Cello & Double-Bass Low End
      this.triggerCelloBass(freq, time, durationSeconds, isDownbeat);

      // 2c. Occasion-Specific Specialty Acoustic Instrument (Sitar, Tanpura, Glockenspiel, Harp, Pipe Organ, Nylon Guitar)
      this.triggerSpecialtyInstrument(freq, time, durationSeconds, this.currentOccasion, isDownbeat);
    }
  }

  private triggerOscillator(freq: number, startTime: number, duration: number) {
    if (!this.ctx || !this.rootGain) return;
    const targetBus = this.busInput || this.rootGain;

    switch (this.activeInstrument) {
      case 'celeste': {
        // Authentic Acoustic Music Box / Metal Tine
        // 1. Warm Fundamental (Sine)
        const osc1 = this.ctx.createOscillator();
        const gain1 = this.ctx.createGain();
        osc1.type = 'sine';
        osc1.frequency.setValueAtTime(freq, startTime);

        gain1.gain.setValueAtTime(0, startTime);
        gain1.gain.linearRampToValueAtTime(0.75, startTime + 0.003); // Instant mechanical strike
        gain1.gain.exponentialRampToValueAtTime(0.001, startTime + duration * 1.8);

        osc1.connect(gain1);
        gain1.connect(targetBus);
        osc1.start(startTime);
        osc1.stop(startTime + duration * 2.0);

        // 2. Warm Second Harmonic (Octave)
        const osc2 = this.ctx.createOscillator();
        const gain2 = this.ctx.createGain();
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(freq * 2, startTime);

        gain2.gain.setValueAtTime(0, startTime);
        gain2.gain.linearRampToValueAtTime(0.22, startTime + 0.003);
        gain2.gain.exponentialRampToValueAtTime(0.001, startTime + duration * 0.9);

        osc2.connect(gain2);
        gain2.connect(targetBus);
        osc2.start(startTime);
        osc2.stop(startTime + duration * 1.0);

        // 3. Metallic Tine Pluck Transient (Inharmonic physical chime strike)
        const tineOsc = this.ctx.createOscillator();
        const tineGain = this.ctx.createGain();
        tineOsc.type = 'triangle';
        tineOsc.frequency.setValueAtTime(freq * 4.18, startTime);

        tineGain.gain.setValueAtTime(0, startTime);
        tineGain.gain.linearRampToValueAtTime(0.18, startTime + 0.002);
        tineGain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.045); // Dies in 45ms

        tineOsc.connect(tineGain);
        tineGain.connect(targetBus);
        tineOsc.start(startTime);
        tineOsc.stop(startTime + 0.05);
        break;
      }

      case 'chime': {
        // Acoustic Symphonic Bell / Tubular Campanella
        // 1. Dual detuned oscillators for lush acoustic chorus
        const oscA = this.ctx.createOscillator();
        const oscB = this.ctx.createOscillator();
        const chimeGain = this.ctx.createGain();

        oscA.type = 'sine';
        oscB.type = 'triangle';
        oscA.frequency.setValueAtTime(freq, startTime);
        oscB.frequency.setValueAtTime(freq * 1.0025, startTime); // Subtle 4-cent physical acoustic chorusing

        chimeGain.gain.setValueAtTime(0, startTime);
        chimeGain.gain.linearRampToValueAtTime(0.68, startTime + 0.006);
        chimeGain.gain.exponentialRampToValueAtTime(0.001, startTime + duration * 2.4);

        oscA.connect(chimeGain);
        oscB.connect(chimeGain);
        chimeGain.connect(targetBus);

        oscA.start(startTime);
        oscB.start(startTime);
        oscA.stop(startTime + duration * 2.5);
        oscB.stop(startTime + duration * 2.5);

        // 2. Chime Harmonic Overtone (Minor Third / Quint bell signature)
        const overtoneOsc = this.ctx.createOscillator();
        const overtoneGain = this.ctx.createGain();
        overtoneOsc.type = 'sine';
        overtoneOsc.frequency.setValueAtTime(freq * 2.76, startTime);

        overtoneGain.gain.setValueAtTime(0, startTime);
        overtoneGain.gain.linearRampToValueAtTime(0.16, startTime + 0.008);
        overtoneGain.gain.exponentialRampToValueAtTime(0.001, startTime + duration * 1.2);

        overtoneOsc.connect(overtoneGain);
        overtoneGain.connect(targetBus);
        overtoneOsc.start(startTime);
        overtoneOsc.stop(startTime + duration * 1.3);
        break;
      }

      case 'ambient': {
        // Acoustic Chamber String & Warm Flute Pad
        const osc = this.ctx.createOscillator();
        const oscGain = this.ctx.createGain();
        const padFilter = this.ctx.createBiquadFilter();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, startTime);

        // Dynamic warm acoustic filter sweep
        padFilter.type = 'lowpass';
        padFilter.frequency.setValueAtTime(800, startTime);
        padFilter.frequency.linearRampToValueAtTime(2400, startTime + 0.12);
        padFilter.frequency.exponentialRampToValueAtTime(1400, startTime + duration);

        oscGain.gain.setValueAtTime(0, startTime);
        oscGain.gain.linearRampToValueAtTime(0.42, startTime + 0.08); // Gentle acoustic breath
        oscGain.gain.exponentialRampToValueAtTime(0.01, startTime + duration * 1.1);

        osc.connect(padFilter);
        padFilter.connect(oscGain);
        oscGain.connect(targetBus);

        osc.start(startTime);
        osc.stop(startTime + duration * 1.4);
        break;
      }

      case 'arcade': {
        // Refined Chiptune (Square with anti-aliasing lowpass filter)
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const filter = this.ctx.createBiquadFilter();

        osc.type = 'square';
        osc.frequency.setValueAtTime(freq, startTime);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(4500, startTime); // Warm vintage roll-off

        gain.gain.setValueAtTime(0, startTime);
        gain.gain.linearRampToValueAtTime(0.28, startTime + 0.005);
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration * 0.7);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(targetBus);

        osc.start(startTime);
        osc.stop(startTime + duration * 0.8);
        break;
      }

      case 'flute': {
        // Acoustic Concert Flute (Air column resonance, gentle breath harmonic & delayed lyrical vibrato)
        const primaryOsc = this.ctx.createOscillator();
        const overtoneOsc = this.ctx.createOscillator();
        const fluteGain = this.ctx.createGain();
        const overtoneGain = this.ctx.createGain();
        const bodyFilter = this.ctx.createBiquadFilter();

        // 1. Pure wooden tube fundamental
        primaryOsc.type = 'sine';
        primaryOsc.frequency.setValueAtTime(freq, startTime);

        // 2. Second harmonic (gentle octave octave air embouchure)
        overtoneOsc.type = 'triangle';
        overtoneOsc.frequency.setValueAtTime(freq * 2, startTime);

        // 3. Natural human flute vibrato LFO (5.2 Hz) ramping in after attack
        const vibratoLfo = this.ctx.createOscillator();
        const vibratoGain = this.ctx.createGain();
        vibratoLfo.type = 'sine';
        vibratoLfo.frequency.setValueAtTime(5.2, startTime);
        vibratoGain.gain.setValueAtTime(0, startTime);
        vibratoGain.gain.linearRampToValueAtTime(0, startTime + 0.12); // Subtle initial stillness
        vibratoGain.gain.linearRampToValueAtTime(freq * 0.016, startTime + Math.min(duration, 0.45)); // Warm 1.6% vibrato depth

        vibratoLfo.connect(vibratoGain);
        vibratoGain.connect(primaryOsc.frequency);
        vibratoLfo.start(startTime);
        vibratoLfo.stop(startTime + duration * 1.5);

        // 4. Acoustic body formant filter
        bodyFilter.type = 'bandpass';
        bodyFilter.frequency.setValueAtTime(Math.min(3000, Math.max(600, freq * 1.5)), startTime);
        bodyFilter.Q.setValueAtTime(1.8, startTime);

        // 5. Breathy embouchure attack & singing decay
        fluteGain.gain.setValueAtTime(0, startTime);
        fluteGain.gain.linearRampToValueAtTime(0.48, startTime + 0.06); // Breath attack
        fluteGain.gain.setValueAtTime(0.44, startTime + duration * 0.7);
        fluteGain.gain.exponentialRampToValueAtTime(0.001, startTime + duration * 1.3);

        overtoneGain.gain.setValueAtTime(0, startTime);
        overtoneGain.gain.linearRampToValueAtTime(0.12, startTime + 0.08);
        overtoneGain.gain.exponentialRampToValueAtTime(0.001, startTime + duration * 1.0);

        primaryOsc.connect(fluteGain);
        overtoneOsc.connect(overtoneGain);
        overtoneGain.connect(fluteGain);

        fluteGain.connect(bodyFilter);
        bodyFilter.connect(targetBus);

        primaryOsc.start(startTime);
        overtoneOsc.start(startTime);
        primaryOsc.stop(startTime + duration * 1.4);
        overtoneOsc.stop(startTime + duration * 1.4);
        break;
      }

      case 'violin': {
        // Acoustic Concert Violin (Bowed string sawtooth + dual spruce body formant resonance + expressive vibrato)
        const bowSawOsc = this.ctx.createOscillator();
        const bowSubOsc = this.ctx.createOscillator();
        const violinGain = this.ctx.createGain();
        const spruceResonance = this.ctx.createBiquadFilter();
        const highRollOff = this.ctx.createBiquadFilter();

        bowSawOsc.type = 'sawtooth';
        bowSawOsc.frequency.setValueAtTime(freq, startTime);

        bowSubOsc.type = 'triangle';
        bowSubOsc.frequency.setValueAtTime(freq, startTime);

        // Expressive finger vibrato LFO (5.6 Hz) ramping smoothly
        const vibratoLfo = this.ctx.createOscillator();
        const vibratoGain = this.ctx.createGain();
        vibratoLfo.type = 'sine';
        vibratoLfo.frequency.setValueAtTime(5.6, startTime);
        vibratoGain.gain.setValueAtTime(0, startTime);
        vibratoGain.gain.linearRampToValueAtTime(0, startTime + 0.08);
        vibratoGain.gain.linearRampToValueAtTime(freq * 0.019, startTime + Math.min(duration, 0.4)); // Warm sweet vibrato

        vibratoLfo.connect(vibratoGain);
        vibratoGain.connect(bowSawOsc.frequency);
        vibratoLfo.start(startTime);
        vibratoLfo.stop(startTime + duration * 1.6);

        // Acoustic spruce body resonance peak (around 1900 Hz)
        spruceResonance.type = 'peaking';
        spruceResonance.frequency.setValueAtTime(1900, startTime);
        spruceResonance.gain.setValueAtTime(7.0, startTime);
        spruceResonance.Q.setValueAtTime(2.2, startTime);

        // Warm high-frequency acoustic body roll-off
        highRollOff.type = 'lowpass';
        highRollOff.frequency.setValueAtTime(3600, startTime);

        // Bow stroke envelope: tactile ramp up (simulating horsehair friction), sustain, and natural string ring-out
        violinGain.gain.setValueAtTime(0, startTime);
        violinGain.gain.linearRampToValueAtTime(0.42, startTime + 0.07); // Gentle bow stroke
        violinGain.gain.setValueAtTime(0.38, startTime + duration * 0.75);
        violinGain.gain.exponentialRampToValueAtTime(0.001, startTime + duration * 1.5);

        bowSawOsc.connect(spruceResonance);
        bowSubOsc.connect(spruceResonance);
        spruceResonance.connect(highRollOff);
        highRollOff.connect(violinGain);
        violinGain.connect(targetBus);

        bowSawOsc.start(startTime);
        bowSubOsc.start(startTime);
        bowSawOsc.stop(startTime + duration * 1.6);
        bowSubOsc.stop(startTime + duration * 1.6);
        break;
      }
    }
  }

  // Grand Piano Harmony Chords Voice
  private triggerPianoAccompaniment(freq: number, startTime: number, duration: number, isDownbeat: boolean) {
    if (!this.ctx || !this.rootGain) return;
    const targetBus = this.busInput || this.rootGain;

    // Grand Piano Hammer & Soundboard
    // Root or lower fifth / octave chord tone
    const pianoFreq = freq > 400 ? freq * 0.5 : freq * 0.75;
    
    // Fundamental string resonance
    const stringOsc = this.ctx.createOscillator();
    const stringGain = this.ctx.createGain();
    const hammerFilter = this.ctx.createBiquadFilter();

    stringOsc.type = 'triangle';
    stringOsc.frequency.setValueAtTime(pianoFreq, startTime);

    hammerFilter.type = 'lowpass';
    hammerFilter.frequency.setValueAtTime(isDownbeat ? 2200 : 1600, startTime);
    hammerFilter.frequency.exponentialRampToValueAtTime(700, startTime + duration);

    const velocity = isDownbeat ? 0.22 : 0.15;
    stringGain.gain.setValueAtTime(0, startTime);
    stringGain.gain.linearRampToValueAtTime(velocity, startTime + 0.004); // Struck wooden hammer
    stringGain.gain.exponentialRampToValueAtTime(0.001, startTime + Math.max(0.3, duration * 1.5));

    stringOsc.connect(hammerFilter);
    hammerFilter.connect(stringGain);
    stringGain.connect(targetBus);

    stringOsc.start(startTime);
    stringOsc.stop(startTime + Math.max(0.4, duration * 1.6));

    // Wooden soundboard body harmonic
    const bodyOsc = this.ctx.createOscillator();
    const bodyGain = this.ctx.createGain();
    bodyOsc.type = 'sine';
    bodyOsc.frequency.setValueAtTime(pianoFreq * 0.5, startTime);

    bodyGain.gain.setValueAtTime(0, startTime);
    bodyGain.gain.linearRampToValueAtTime(velocity * 0.45, startTime + 0.008);
    bodyGain.gain.exponentialRampToValueAtTime(0.001, startTime + Math.max(0.25, duration * 1.1));

    bodyOsc.connect(bodyGain);
    bodyGain.connect(targetBus);

    bodyOsc.start(startTime);
    bodyOsc.stop(startTime + Math.max(0.3, duration * 1.2));
  }

  // Bowed Chamber Cello & Double-Bass Low End Voice
  private triggerCelloBass(freq: number, startTime: number, duration: number, isDownbeat: boolean) {
    if (!this.ctx || !this.rootGain) return;
    if (!isDownbeat && duration < 1.0) return; // Cello emphasizes rhythmic downbeats & held notes
    const targetBus = this.busInput || this.rootGain;

    // Drop into warm cello / double-bass register (C2 - A3, 65Hz - 220Hz)
    let celloFreq = freq;
    while (celloFreq > 220) {
      celloFreq *= 0.5;
    }

    const celloOsc = this.ctx.createOscillator();
    const celloGain = this.ctx.createGain();
    const bodyFilter = this.ctx.createBiquadFilter();

    // Natural 4.6Hz bow vibrato LFO
    const vibratoLfo = this.ctx.createOscillator();
    const vibratoGain = this.ctx.createGain();
    vibratoLfo.frequency.setValueAtTime(4.6, startTime);
    vibratoGain.gain.setValueAtTime(celloFreq * 0.015, startTime); // Subtle 1.5% pitch nuance
    vibratoLfo.connect(vibratoGain);
    vibratoGain.connect(celloOsc.frequency);

    celloOsc.type = 'sawtooth';
    celloOsc.frequency.setValueAtTime(celloFreq, startTime);

    // Warm wooden chamber cello body resonance filter
    bodyFilter.type = 'lowpass';
    bodyFilter.frequency.setValueAtTime(520, startTime);
    bodyFilter.Q.setValueAtTime(1.8, startTime);

    const celloVol = isDownbeat ? 0.20 : 0.13;
    celloGain.gain.setValueAtTime(0, startTime);
    celloGain.gain.linearRampToValueAtTime(celloVol, startTime + 0.06); // Bow stroke draw
    celloGain.gain.exponentialRampToValueAtTime(0.001, startTime + duration * 1.3);

    celloOsc.connect(bodyFilter);
    bodyFilter.connect(celloGain);
    celloGain.connect(targetBus);

    vibratoLfo.start(startTime);
    celloOsc.start(startTime);
    vibratoLfo.stop(startTime + duration * 1.4);
    celloOsc.stop(startTime + duration * 1.4);
  }

  // Occasion-Specific Specialty Acoustic Instrument Layer
  private triggerSpecialtyInstrument(freq: number, startTime: number, duration: number, occasion: string, isDownbeat: boolean) {
    if (!this.ctx || !this.rootGain) return;
    const targetBus = this.busInput || this.rootGain;

    const occ = (occasion || '').toLowerCase();

    if (occ.includes('diwali') || occ.includes('deepawali')) {
      // 1. Classical Acoustic Sitar (Meend pitch bend + Jawari bridge buzz)
      const sitarOsc = this.ctx.createOscillator();
      const sitarGain = this.ctx.createGain();
      const sitarFilter = this.ctx.createBiquadFilter();

      sitarOsc.type = 'triangle';
      // Meend ornament: subtle upward pitch bend on pluck
      sitarOsc.frequency.setValueAtTime(freq * 0.985, startTime);
      sitarOsc.frequency.exponentialRampToValueAtTime(freq, startTime + 0.08);

      // Jawari buzzing overtone filter
      sitarFilter.type = 'bandpass';
      sitarFilter.frequency.setValueAtTime(freq * 2.15, startTime);
      sitarFilter.Q.setValueAtTime(3.2, startTime);

      sitarGain.gain.setValueAtTime(0, startTime);
      sitarGain.gain.linearRampToValueAtTime(0.20, startTime + 0.005);
      sitarGain.gain.exponentialRampToValueAtTime(0.001, startTime + duration * 1.2);

      sitarOsc.connect(sitarFilter);
      sitarFilter.connect(sitarGain);
      sitarGain.connect(targetBus);

      sitarOsc.start(startTime);
      sitarOsc.stop(startTime + duration * 1.3);

      // 2. Tanpura Resonance Drone on Downbeat
      if (isDownbeat) {
        const droneOsc = this.ctx.createOscillator();
        const droneGain = this.ctx.createGain();
        droneOsc.type = 'sine';
        droneOsc.frequency.setValueAtTime(freq * 0.5, startTime);
        droneGain.gain.setValueAtTime(0, startTime);
        droneGain.gain.linearRampToValueAtTime(0.12, startTime + 0.1);
        droneGain.gain.exponentialRampToValueAtTime(0.001, startTime + duration * 2.0);

        droneOsc.connect(droneGain);
        droneGain.connect(targetBus);
        droneOsc.start(startTime);
        droneOsc.stop(startTime + duration * 2.2);
      }
    } else if (occ.includes('christmas') || occ.includes('holiday')) {
      // Orchestral Sleigh Bell Glockenspiel Sparkle
      const glockOsc = this.ctx.createOscillator();
      const glockGain = this.ctx.createGain();
      glockOsc.type = 'sine';
      glockOsc.frequency.setValueAtTime(freq * 2.0, startTime); // Crisp 2x octave bell overtone

      glockGain.gain.setValueAtTime(0, startTime);
      glockGain.gain.linearRampToValueAtTime(0.18, startTime + 0.003);
      glockGain.gain.exponentialRampToValueAtTime(0.0005, startTime + duration * 1.6);

      glockOsc.connect(glockGain);
      glockGain.connect(targetBus);
      glockOsc.start(startTime);
      glockOsc.stop(startTime + duration * 1.7);
    } else if (occ.includes('wedding') || occ.includes('anniversary')) {
      // Concert Harp Rolled Arpeggio Pluck
      const harpOsc = this.ctx.createOscillator();
      const harpGain = this.ctx.createGain();
      const harpFilter = this.ctx.createBiquadFilter();

      harpOsc.type = 'triangle';
      harpOsc.frequency.setValueAtTime(freq * 1.5, startTime);

      harpFilter.type = 'lowpass';
      harpFilter.frequency.setValueAtTime(3200, startTime);

      harpGain.gain.setValueAtTime(0, startTime);
      harpGain.gain.linearRampToValueAtTime(0.19, startTime + 0.006);
      harpGain.gain.exponentialRampToValueAtTime(0.001, startTime + duration * 1.4);

      harpOsc.connect(harpFilter);
      harpFilter.connect(harpGain);
      harpGain.connect(targetBus);
      harpOsc.start(startTime);
      harpOsc.stop(startTime + duration * 1.5);
    } else if (occ.includes('halloween')) {
      // Gothic Cathedral Pipe Organ Flue Voice
      const organOsc1 = this.ctx.createOscillator();
      const organOsc2 = this.ctx.createOscillator();
      const organGain = this.ctx.createGain();

      organOsc1.type = 'sawtooth';
      organOsc2.type = 'triangle';
      organOsc1.frequency.setValueAtTime(freq * 0.5, startTime); // Sub flue pipe
      organOsc2.frequency.setValueAtTime(freq, startTime);

      const organFilter = this.ctx.createBiquadFilter();
      organFilter.type = 'lowpass';
      organFilter.frequency.setValueAtTime(1400, startTime);

      organGain.gain.setValueAtTime(0, startTime);
      organGain.gain.linearRampToValueAtTime(0.16, startTime + 0.04);
      organGain.gain.exponentialRampToValueAtTime(0.001, startTime + duration * 1.1);

      organOsc1.connect(organFilter);
      organOsc2.connect(organFilter);
      organFilter.connect(organGain);
      organGain.connect(targetBus);

      organOsc1.start(startTime);
      organOsc2.start(startTime);
      organOsc1.stop(startTime + duration * 1.2);
      organOsc2.stop(startTime + duration * 1.2);
    } else if (occ.includes('thankyou') || occ.includes('getwell') || occ.includes('acoustic')) {
      // Spanish Classical Nylon Guitar Body Resonance
      const guitarOsc = this.ctx.createOscillator();
      const guitarGain = this.ctx.createGain();
      const guitarFilter = this.ctx.createBiquadFilter();

      guitarOsc.type = 'triangle';
      guitarOsc.frequency.setValueAtTime(freq, startTime);

      guitarFilter.type = 'bandpass';
      guitarFilter.frequency.setValueAtTime(850, startTime); // Wooden guitar soundhole formant
      guitarFilter.Q.setValueAtTime(1.5, startTime);

      guitarGain.gain.setValueAtTime(0, startTime);
      guitarGain.gain.linearRampToValueAtTime(0.18, startTime + 0.005);
      guitarGain.gain.exponentialRampToValueAtTime(0.001, startTime + duration * 1.2);

      guitarOsc.connect(guitarFilter);
      guitarFilter.connect(guitarGain);
      guitarGain.connect(targetBus);

      guitarOsc.start(startTime);
      guitarOsc.stop(startTime + duration * 1.3);
    } else if (occ.includes('graduation') || occ.includes('congratulations')) {
      // Orchestral Fanfare Brass Resonance
      const hornOsc = this.ctx.createOscillator();
      const hornGain = this.ctx.createGain();
      const hornFilter = this.ctx.createBiquadFilter();

      hornOsc.type = 'sawtooth';
      hornOsc.frequency.setValueAtTime(freq * 0.5, startTime);

      hornFilter.type = 'lowpass';
      hornFilter.frequency.setValueAtTime(1800, startTime);
      hornFilter.frequency.exponentialRampToValueAtTime(900, startTime + duration);

      hornGain.gain.setValueAtTime(0, startTime);
      hornGain.gain.linearRampToValueAtTime(0.17, startTime + 0.03);
      hornGain.gain.exponentialRampToValueAtTime(0.001, startTime + duration * 1.0);

      hornOsc.connect(hornFilter);
      hornFilter.connect(hornGain);
      hornGain.connect(targetBus);

      hornOsc.start(startTime);
      hornOsc.stop(startTime + duration * 1.1);
    }
  }

  public pause() {
    this.stop();
  }

  public stop() {
    this.isSynthesizing = false;
    if (this.timerId) {
      clearTimeout(this.timerId);
      this.timerId = null;
    }
  }

  public isPlaying(): boolean {
    return this.isSynthesizing;
  }

  /**
   * Spooky Procedural Sound Effects Engine (Pure Web Audio synthesis)
   * Supports: bats (flapping wings), skeleton (bone rattle), ghost (eerie wail),
   * pumpkin (mystic ember chime), thunder (sub-bass storm rumble), bell (gothic manor chimes).
   */
  public playSpookySound(fx: 'bats' | 'skeleton' | 'ghost' | 'pumpkin' | 'thunder' | 'bell'): void {
    this.initContext();
    if (!this.ctx || !this.rootGain) return;

    const ctx = this.ctx;
    const now = ctx.currentTime;

    try {
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      switch (fx) {
        case 'bats': {
          // Rapid fluttering bat wing whooshes
          const flapTimes = [0, 0.07, 0.14, 0.22, 0.30];
          flapTimes.forEach((delay, idx) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            const filter = ctx.createBiquadFilter();

            filter.type = 'bandpass';
            filter.frequency.setValueAtTime(800 + idx * 100, now + delay);
            filter.Q.setValueAtTime(2.5, now + delay);

            osc.type = 'triangle';
            osc.frequency.setValueAtTime(280 - idx * 15, now + delay);
            osc.frequency.exponentialRampToValueAtTime(75, now + delay + 0.05);

            gain.gain.setValueAtTime(0, now + delay);
            gain.gain.linearRampToValueAtTime(0.55, now + delay + 0.01);
            gain.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.06);

            osc.connect(filter);
            filter.connect(gain);
            gain.connect(this.rootGain!);

            osc.start(now + delay);
            osc.stop(now + delay + 0.07);
          });
          break;
        }

        case 'skeleton': {
          // Sharp bone clatter / marimba rattle
          const clatterFreqs = [1250, 1050, 1400, 890, 1150, 780];
          clatterFreqs.forEach((freq, idx) => {
            const delay = idx * 0.055;
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            osc.type = 'triangle';
            osc.frequency.setValueAtTime(freq, now + delay);
            osc.frequency.exponentialRampToValueAtTime(freq * 0.8, now + delay + 0.04);

            gain.gain.setValueAtTime(0, now + delay);
            gain.gain.linearRampToValueAtTime(0.65, now + delay + 0.005);
            gain.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.05);

            osc.connect(gain);
            gain.connect(this.rootGain!);

            osc.start(now + delay);
            osc.stop(now + delay + 0.06);
          });
          break;
        }

        case 'ghost': {
          // Ethereal theremin gliding wail with eerie vibrato
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          const lfo = ctx.createOscillator();
          const lfoGain = ctx.createGain();

          lfo.frequency.setValueAtTime(5.5, now); // 5.5 Hz spooky vibrato
          lfoGain.gain.setValueAtTime(22, now);
          lfo.connect(osc.frequency);

          osc.type = 'sine';
          osc.frequency.setValueAtTime(360, now);
          osc.frequency.linearRampToValueAtTime(580, now + 0.6);
          osc.frequency.linearRampToValueAtTime(320, now + 1.3);

          gain.gain.setValueAtTime(0, now);
          gain.gain.linearRampToValueAtTime(0.4, now + 0.25);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 1.4);

          osc.connect(gain);
          gain.connect(this.rootGain!);

          lfo.start(now);
          osc.start(now);
          lfo.stop(now + 1.4);
          osc.stop(now + 1.4);
          break;
        }

        case 'pumpkin': {
          // Mystic ember chime / glowing chord
          const chord = [293.66, 349.23, 415.30, 493.88, 587.33]; // D diminished 7th
          chord.forEach((freq, idx) => {
            const delay = idx * 0.07;
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, now + delay);

            gain.gain.setValueAtTime(0, now + delay);
            gain.gain.linearRampToValueAtTime(0.45, now + delay + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.001, now + delay + 1.2);

            osc.connect(gain);
            gain.connect(this.rootGain!);

            osc.start(now + delay);
            osc.stop(now + delay + 1.3);
          });
          break;
        }

        case 'thunder': {
          // Low-frequency storm rumble
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          const filter = ctx.createBiquadFilter();

          filter.type = 'lowpass';
          filter.frequency.setValueAtTime(180, now);
          filter.frequency.linearRampToValueAtTime(70, now + 1.5);

          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(80, now);
          osc.frequency.linearRampToValueAtTime(38, now + 1.6);

          gain.gain.setValueAtTime(0, now);
          gain.gain.linearRampToValueAtTime(0.7, now + 0.12);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 1.7);

          osc.connect(filter);
          filter.connect(gain);
          gain.connect(this.rootGain!);

          osc.start(now);
          osc.stop(now + 1.8);
          break;
        }

        case 'bell': {
          // Gothic church manor bell
          const partials = [
            { f: 220, g: 0.7, d: 2.5 },
            { f: 330, g: 0.35, d: 2.0 },
            { f: 440, g: 0.25, d: 1.6 },
            { f: 554.37, g: 0.18, d: 1.2 }
          ];

          partials.forEach((p) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            osc.type = 'sine';
            osc.frequency.setValueAtTime(p.f, now);

            gain.gain.setValueAtTime(0, now);
            gain.gain.linearRampToValueAtTime(p.g, now + 0.015);
            gain.gain.exponentialRampToValueAtTime(0.001, now + p.d);

            osc.connect(gain);
            gain.connect(this.rootGain!);

            osc.start(now);
            osc.stop(now + p.d);
          });
          break;
        }
      }
    } catch (e) {
      console.warn('[AudioSynth] Spooky sound error:', e);
    }
  }

  /**
   * High-energy celebratory brass party horns fanfare
   * Features multi-oscillator brass envelope, punchy attack, and uplifting trumpet/horn progression
   */
  public playCelebrationHorns() {
    this.initContext();
    if (!this.ctx || !this.rootGain) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;

    try {
      // Fanfare sequence: G4 -> C5 -> E5 -> G5 sustained triumphant chord
      const fanfareNotes = [
        { note: 'G4', freq: 392.00, time: 0.0, dur: 0.14 },
        { note: 'C5', freq: 523.25, time: 0.14, dur: 0.14 },
        { note: 'E5', freq: 659.25, time: 0.28, dur: 0.16 },
        { note: 'G5', freq: 783.99, time: 0.44, dur: 0.95 },
        // Accompanying harmony for the sustained chord
        { note: 'E5_harm', freq: 659.25, time: 0.44, dur: 0.95 },
        { note: 'C5_harm', freq: 523.25, time: 0.44, dur: 0.95 }
      ];

      fanfareNotes.forEach((fn) => {
        const startTime = now + fn.time;
        const dur = fn.dur;

        // Brass Oscillator 1: Sawtooth (Primary body)
        const osc1 = ctx.createOscillator();
        osc1.type = 'sawtooth';
        osc1.frequency.setValueAtTime(fn.freq, startTime);

        // Brass Oscillator 2: Detuned for rich acoustic warmth
        const osc2 = ctx.createOscillator();
        osc2.type = 'sawtooth';
        osc2.frequency.setValueAtTime(fn.freq * 1.004, startTime);

        // Resonant Brass Lowpass Filter
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.Q.setValueAtTime(3.2, startTime);
        // Brass "bite" envelope on filter
        filter.frequency.setValueAtTime(450, startTime);
        filter.frequency.exponentialRampToValueAtTime(2600, startTime + 0.035);
        filter.frequency.exponentialRampToValueAtTime(1400, startTime + dur);

        // Amplitude Gain
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0, startTime);
        gain.gain.linearRampToValueAtTime(0.35, startTime + 0.025);
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + dur);

        // Subtle horn vibrato on longer notes
        if (dur > 0.4) {
          const lfo = ctx.createOscillator();
          const lfoGain = ctx.createGain();
          lfo.frequency.setValueAtTime(5.8, startTime);
          lfoGain.gain.setValueAtTime(4.5, startTime);
          lfo.connect(osc1.frequency);
          lfo.connect(osc2.frequency);
          lfo.start(startTime + 0.15);
          lfo.stop(startTime + dur);
        }

        osc1.connect(filter);
        osc2.connect(filter);
        filter.connect(gain);
        gain.connect(this.busInput || this.rootGain!);

        osc1.start(startTime);
        osc2.start(startTime);
        osc1.stop(startTime + dur + 0.05);
        osc2.stop(startTime + dur + 0.05);
      });
    } catch (e) {
      console.warn('[AudioSynth] Celebration horn error:', e);
    }
  }

  /**
   * Confetti Party Popper Sound
   * Sharp pressurized pop transient + celebratory glitter sparkle
   */
  public playConfettiPop() {
    this.initContext();
    if (!this.ctx || !this.rootGain) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;

    try {
      // 1. Noise pop buffer (compressed air release)
      const bufferSize = ctx.sampleRate * 0.08;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.2));
      }

      const whiteNoise = ctx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;

      const popFilter = ctx.createBiquadFilter();
      popFilter.type = 'bandpass';
      popFilter.frequency.setValueAtTime(180, now);
      popFilter.frequency.exponentialRampToValueAtTime(80, now + 0.06);
      popFilter.Q.setValueAtTime(2.0, now);

      const popGain = ctx.createGain();
      popGain.gain.setValueAtTime(0.9, now);
      popGain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

      whiteNoise.connect(popFilter);
      popFilter.connect(popGain);
      popGain.connect(this.busInput || this.rootGain!);
      whiteNoise.start(now);

      // 2. Rising celebratory party whistle / glissando
      const whistleOsc = ctx.createOscillator();
      const whistleGain = ctx.createGain();
      whistleOsc.type = 'triangle';
      whistleOsc.frequency.setValueAtTime(400, now);
      whistleOsc.frequency.exponentialRampToValueAtTime(1600, now + 0.15);

      whistleGain.gain.setValueAtTime(0.0, now);
      whistleGain.gain.linearRampToValueAtTime(0.25, now + 0.02);
      whistleGain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

      whistleOsc.connect(whistleGain);
      whistleGain.connect(this.busInput || this.rootGain!);
      whistleOsc.start(now);
      whistleOsc.stop(now + 0.2);

      // 3. Sparkling shimmer bells cascade
      const chimeFreqs = [1046.50, 1318.51, 1567.98, 2093.00]; // C6, E6, G6, C7
      chimeFreqs.forEach((freq, idx) => {
        const chimeOsc = ctx.createOscillator();
        const chimeGain = ctx.createGain();
        chimeOsc.type = 'sine';
        chimeOsc.frequency.setValueAtTime(freq, now + 0.05 + idx * 0.04);

        chimeGain.gain.setValueAtTime(0, now + 0.05 + idx * 0.04);
        chimeGain.gain.linearRampToValueAtTime(0.2, now + 0.05 + idx * 0.04 + 0.005);
        chimeGain.gain.exponentialRampToValueAtTime(0.001, now + 0.4 + idx * 0.05);

        chimeOsc.connect(chimeGain);
        chimeGain.connect(this.busInput || this.rootGain!);
        chimeOsc.start(now + 0.05 + idx * 0.04);
        chimeOsc.stop(now + 0.5 + idx * 0.05);
      });
    } catch (e) {
      console.warn('[AudioSynth] Confetti pop error:', e);
    }
  }

  /**
   * Uplifting Cheer-Up Sunshine Chime
   * Warm, radiant bell chime for uplifting friendship and encouragement
   */
  public playCheerChime() {
    this.initContext();
    if (!this.ctx || !this.rootGain) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;

    try {
      const sunshineChord = [523.25, 659.25, 783.99, 987.77, 1046.50]; // C Major 7th arpeggio
      sunshineChord.forEach((freq, idx) => {
        const delay = idx * 0.08;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + delay);

        gain.gain.setValueAtTime(0, now + delay);
        gain.gain.linearRampToValueAtTime(0.35, now + delay + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.001, now + delay + 1.2);

        osc.connect(gain);
        gain.connect(this.busInput || this.rootGain!);

        osc.start(now + delay);
        osc.stop(now + delay + 1.3);
      });
    } catch (e) {
      console.warn('[AudioSynth] Cheer chime error:', e);
    }
  }
}

// Global single instances keep AudioContext lifecycle clean
export const globalSynth = new MelodicSynthesizer();
