// Web Audio API Procedural Music Synthesizer & Acoustic Ensemble Engine
// High-fidelity physical modeling, multi-instrument polyphonic voicing, stereo spatial panning, and concert hall acoustics.

export type SynthInstrument = 'celeste' | 'chime' | 'ambient' | 'arcade' | 'flute' | 'violin';

export interface SynthNote {
  note: string;
  duration: number; // in beats (e.g., 1 is a quarter note, 0.5 is eighth, etc.)
}

const NOTE_MAP: Record<string, number> = {
  'C': 0, 'C#': 1, 'Db': 1,
  'D': 2, 'D#': 3, 'Eb': 3,
  'E': 4,
  'F': 5, 'F#': 6, 'Gb': 6,
  'G': 7, 'G#': 8, 'Ab': 8,
  'A': 9, 'A#': 10, 'Bb': 10,
  'B': 11
};

export function noteToFreq(noteStr: string): number {
  if (!noteStr || noteStr === 'REST' || noteStr === 'R') return 0;
  
  const match = noteStr.match(/^([A-G][#b]?)(\d)$/);
  if (!match) return 0;
  
  const name = match[1];
  const octave = parseInt(match[2], 10);
  const semitone = NOTE_MAP[name];
  if (semitone === undefined) return 0;
  
  // Midi note number: C4 is 60 (440 Hz is A4 / midi 69)
  const midi = 12 * (octave + 1) + semitone;
  return 440 * Math.pow(2, (midi - 69) / 12);
}

// Composition Sequences, Rich Polyphonic Chords & Orchestral Arrangements
export interface MelodyTrack {
  title: string;
  bpm: number;
  orchestration: string;
  instruments: string[];
  notes: SynthNote[];
  chords?: string[][]; // Multi-note chord voicings for each harmonic section
  bassNotes?: string[]; // Authentic bass counterpoint line
}

export const MELODIES: Record<string, MelodyTrack> = {
  birthday: {
    title: 'Happy Birthday to You',
    bpm: 118,
    orchestration: 'Chamber Orchestra, Grand Piano & Music Box',
    instruments: ['Music Box Celeste', 'Grand Piano Chords', 'Bowed Chamber Cello', 'Concert Harp Arpeggios'],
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
    ],
    chords: [
      ['F3', 'A3', 'C4'], ['C3', 'E3', 'G3'],
      ['C3', 'E3', 'G3'], ['F3', 'A3', 'C4'],
      ['F3', 'A3', 'C4'], ['Bb2', 'D3', 'F3'],
      ['F3', 'A3', 'C4'], ['C3', 'G3', 'E4'], ['F3', 'A3', 'C4']
    ],
    bassNotes: ['F2', 'C2', 'C2', 'F2', 'F2', 'Bb1', 'F2', 'C2', 'F2']
  },
  wedding: {
    title: 'Pachelbel Canon in D (Serene)',
    bpm: 72,
    orchestration: 'Royal Chamber Strings, Concert Harp & Grand Piano',
    instruments: ['Concert Harp Arpeggios', 'Lyrical Violin', 'Chamber Cello', 'Grand Piano Chords'],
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
    ],
    chords: [
      ['D3', 'F#3', 'A3', 'D4'], ['A2', 'E3', 'A3', 'C#4'],
      ['B2', 'F#3', 'B3', 'D4'], ['F#2', 'C#3', 'F#3', 'A3'],
      ['G2', 'D3', 'G3', 'B3'], ['D3', 'A3', 'D4', 'F#4'],
      ['G2', 'D3', 'G3', 'B3'], ['A2', 'E3', 'A3', 'C#4']
    ],
    bassNotes: ['D2', 'A1', 'B1', 'F#1', 'G1', 'D1', 'G1', 'A1']
  },
  anniversary: {
    title: 'Clair de Lune (Romance)',
    bpm: 68,
    orchestration: 'Romantic Impressionist Piano, Cellos & Moonlit Bells',
    instruments: ['Concert Grand Piano', 'Chamber Cello', 'Warm Flute', 'Moonlit Music Box'],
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
    ],
    chords: [
      ['Db3', 'Ab3', 'Db4', 'F4'], ['Gb2', 'Db3', 'Gb3', 'Bb3'],
      ['Eb2', 'Bb2', 'Eb3', 'Gb3'], ['Ab2', 'Eb3', 'Gb3', 'C4'],
      ['Db3', 'Ab3', 'Db4', 'F4'], ['Gb2', 'Db3', 'Gb3', 'Bb3'],
      ['Eb2', 'Bb2', 'Eb3', 'Gb3'], ['Db2', 'Ab2', 'F3', 'Db4']
    ],
    bassNotes: ['Db2', 'Gb1', 'Eb2', 'Ab1', 'Db2', 'Gb1', 'Eb2', 'Db1']
  },
  congratulations: {
    title: 'Beethoven Ode to Joy',
    bpm: 124,
    orchestration: 'Symphonic Fanfare, Grand Piano & Celebration Glockenspiel',
    instruments: ['Orchestral Brass Fanfare', 'Celebration Glockenspiel', 'Grand Piano Chords', 'Timpani Bass'],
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
    ],
    chords: [
      ['C3', 'G3', 'C4', 'E4'], ['G2', 'D3', 'G3', 'B3'],
      ['C3', 'G3', 'C4', 'E4'], ['G2', 'D3', 'G3', 'B3'],
      ['C3', 'G3', 'C4', 'E4'], ['G2', 'D3', 'G3', 'B3'],
      ['C3', 'G3', 'C4', 'E4'], ['C3', 'G3', 'C4', 'E4']
    ],
    bassNotes: ['C2', 'G1', 'C2', 'G1', 'C2', 'G1', 'C2', 'C1']
  },
  christmas: {
    title: 'Jingle Bells Sparkle',
    bpm: 136,
    orchestration: 'Holiday Philharmonic, Sleigh Bells & Grand Piano',
    instruments: ['Sleigh Glockenspiel', 'Tubular Bells', 'Grand Piano Chords', 'Walking Double Bass'],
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
    ],
    chords: [
      ['C3', 'E3', 'G3'], ['C3', 'E3', 'G3'], ['C3', 'E3', 'G3'], ['C3', 'E3', 'G3'],
      ['F2', 'C3', 'F3', 'A3'], ['C3', 'E3', 'G3'], ['G2', 'D3', 'F3', 'B3'], ['C3', 'E3', 'G3']
    ],
    bassNotes: ['C2', 'C2', 'C2', 'C2', 'F2', 'C2', 'G2', 'C2']
  },
  halloween: {
    title: 'Spooky Haunted Eve (Gothic Chimes)',
    bpm: 104,
    orchestration: 'Cathedral Pipe Organ, Gothic Celesta & Minor Strings',
    instruments: ['Cathedral Pipe Organ', 'Glass Celesta', 'Minor Chamber Strings', 'Sub-Bass Drone'],
    notes: [
      { note: 'D4', duration: 1.0 }, { note: 'F4', duration: 1.0 }, { note: 'A4', duration: 1.0 }, { note: 'G#4', duration: 1.5 },
      { note: 'E4', duration: 0.5 }, { note: 'F4', duration: 2.0 },
      { note: 'D4', duration: 1.0 }, { note: 'F4', duration: 1.0 }, { note: 'G#4', duration: 1.0 }, { note: 'A4', duration: 1.5 },
      { note: 'D5', duration: 0.5 }, { note: 'C#5', duration: 2.0 },
      { note: 'D5', duration: 1.0 }, { note: 'A#4', duration: 1.0 }, { note: 'A4', duration: 1.0 }, { note: 'F4', duration: 1.0 },
      { note: 'D#4', duration: 1.5 }, { note: 'D4', duration: 2.5 },
      { note: 'REST', duration: 1.0 }
    ],
    chords: [
      ['D2', 'A2', 'D3', 'F3'], ['G2', 'D3', 'G3', 'Bb3'],
      ['A2', 'E3', 'G3', 'C#4'], ['D2', 'A2', 'D3', 'F3'],
      ['Bb1', 'F2', 'Bb2', 'D3'], ['A1', 'E2', 'A2', 'C#3'], ['D1', 'A1', 'D2', 'F2']
    ],
    bassNotes: ['D1', 'G1', 'A1', 'D1', 'Bb1', 'A1', 'D1']
  },
  getwell: {
    title: 'Gymnopédie No. 1 (Therapeutic)',
    bpm: 64,
    orchestration: 'Therapeutic Concert Harp, Felt Piano & Bowed Cello',
    instruments: ['Healing Concert Harp', 'Felt Upright Piano', 'Bowed Cello', 'Wooden Flute'],
    notes: [
      { note: 'F#4', duration: 3.0 }, { note: 'A4', duration: 3.0 }, { note: 'G5', duration: 6.0 },
      { note: 'F#4', duration: 3.0 }, { note: 'A4', duration: 3.0 }, { note: 'E5', duration: 6.0 },
      { note: 'D4', duration: 3.0 }, { note: 'F#4', duration: 3.0 }, { note: 'C#5', duration: 6.0 },
      { note: 'B3', duration: 3.0 }, { note: 'D4', duration: 3.0 }, { note: 'F#4', duration: 3.0 }, { note: 'A4', duration: 3.0 },
      { note: 'G4', duration: 6.0 },
      { note: 'REST', duration: 1.0 }
    ],
    chords: [
      ['G2', 'B3', 'D4', 'F#4'], ['D2', 'F#3', 'A3', 'C#4'],
      ['G2', 'B3', 'D4', 'F#4'], ['D2', 'F#3', 'A3', 'C#4'],
      ['B1', 'D3', 'F#3', 'A3'], ['E2', 'G3', 'B3', 'D4']
    ],
    bassNotes: ['G1', 'D1', 'G1', 'D1', 'B1', 'E1']
  },
  goodluck: {
    title: 'Bright Morning Hope',
    bpm: 112,
    orchestration: 'Bright Morning Chimes, Folk Strings & Grand Piano',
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
    ],
    chords: [
      ['C3', 'E3', 'G3', 'C4'], ['E2', 'B2', 'E3', 'G3'],
      ['F2', 'C3', 'F3', 'A3'], ['G2', 'D3', 'G3', 'B3'],
      ['F2', 'C3', 'F3', 'A3'], ['C3', 'G3', 'C4', 'E4'], ['G2', 'D3', 'G3', 'B3']
    ],
    bassNotes: ['C2', 'E2', 'F2', 'G1', 'F2', 'C2', 'G1']
  },
  thankyou: {
    title: 'Warm Sweet Gratitude',
    bpm: 84,
    orchestration: 'Spanish Classical Guitar, Washi Flute & Chamber Cello',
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
    ],
    chords: [
      ['C3', 'E3', 'G3', 'C4'], ['D3', 'F3', 'A3', 'D4'],
      ['G2', 'D3', 'G3', 'B3'], ['C3', 'E3', 'G3', 'C4'],
      ['F2', 'C3', 'F3', 'A3'], ['G2', 'D3', 'G3', 'B3'], ['C3', 'E3', 'G3', 'C4']
    ],
    bassNotes: ['C2', 'D2', 'G1', 'C2', 'F2', 'G1', 'C2']
  },
  graduation: {
    title: 'Pomp and Circumstance',
    bpm: 80,
    orchestration: 'Ceremonial Brass, Philharmonic Strings & Grand Piano',
    instruments: ['Regal Brass Fanfare', 'Grand Piano Chords', 'Bowed Double Bass', 'Orchestral Chimes'],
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
    ],
    chords: [
      ['G2', 'D3', 'G3', 'B3'], ['D3', 'F#3', 'A3', 'D4'],
      ['D3', 'F#3', 'A3'], ['G2', 'D3', 'G3', 'B3'],
      ['G2', 'D3', 'G3', 'B3'], ['C3', 'G3', 'C4', 'E4'],
      ['D3', 'F#3', 'A3'], ['G2', 'D3', 'G3', 'B3']
    ],
    bassNotes: ['G1', 'D2', 'D2', 'G1', 'G1', 'C2', 'D2', 'G1']
  },
  deepawali: {
    title: 'Sacred Diwali Raag of Lights',
    bpm: 96,
    orchestration: 'Classical Sitar, Resonant Tanpura & Harmonium Ensemble',
    instruments: ['Plucked Sitar with Jawari Buzz', 'Resonant Tanpura Drone', 'Warm Harmonium Chords', 'Bowed Cello'],
    notes: [
      { note: 'C4', duration: 1.5 }, { note: 'D4', duration: 0.5 }, { note: 'E4', duration: 1.0 }, { note: 'G4', duration: 1.0 },
      { note: 'A4', duration: 2.0 }, { note: 'C5', duration: 2.0 }, { note: 'D5', duration: 2.0 },
      { note: 'C5', duration: 1.5 }, { note: 'A4', duration: 0.5 }, { note: 'G4', duration: 2.0 },
      { note: 'E4', duration: 1.5 }, { note: 'D4', duration: 0.5 }, { note: 'C4', duration: 3.0 },
      { note: 'REST', duration: 1.0 }
    ],
    chords: [
      ['C3', 'G3', 'C4', 'E4'], ['C3', 'E3', 'G3', 'A3'],
      ['C3', 'G3', 'C4', 'D4'], ['C3', 'G3', 'C4', 'E4']
    ],
    bassNotes: ['C2', 'G1', 'C2', 'C1']
  },
  diwali: {
    title: 'Auspicious Diwali Diyas',
    bpm: 96,
    orchestration: 'Auspicious Sitar, Tanpura & Golden Temple Chimes',
    instruments: ['Plucked Sitar with Jawari Buzz', 'Resonant Tanpura Drone', 'Warm Harmonium Chords', 'Bowed Cello'],
    notes: [
      { note: 'C4', duration: 1.5 }, { note: 'D4', duration: 0.5 }, { note: 'E4', duration: 1.0 }, { note: 'G4', duration: 1.0 },
      { note: 'A4', duration: 2.0 }, { note: 'C5', duration: 2.0 }, { note: 'D5', duration: 2.0 },
      { note: 'C5', duration: 1.5 }, { note: 'A4', duration: 0.5 }, { note: 'G4', duration: 2.0 },
      { note: 'E4', duration: 1.5 }, { note: 'D4', duration: 0.5 }, { note: 'C4', duration: 3.0 },
      { note: 'REST', duration: 1.0 }
    ],
    chords: [
      ['C3', 'G3', 'C4', 'E4'], ['C3', 'E3', 'G3', 'A3'],
      ['C3', 'G3', 'C4', 'D4'], ['C3', 'G3', 'C4', 'E4']
    ],
    bassNotes: ['C2', 'G1', 'C2', 'C1']
  },
  lofi: {
    title: 'Lofi Chill Lullaby',
    bpm: 74,
    orchestration: 'Warm Lofi Rhodes Keys, Deep Upright Bass & Chimes',
    instruments: ['Felt Upright Piano', 'Deep Upright Bass', 'Soft Chimes', 'Mellow Flute'],
    notes: [
      { note: 'C4', duration: 2.0 }, { note: 'E4', duration: 2.0 }, { note: 'G4', duration: 2.0 }, { note: 'B4', duration: 2.0 },
      { note: 'A4', duration: 2.0 }, { note: 'C5', duration: 2.0 }, { note: 'E5', duration: 2.0 }, { note: 'G5', duration: 2.0 },
      { note: 'F4', duration: 2.0 }, { note: 'A4', duration: 2.0 }, { note: 'C5', duration: 2.0 }, { note: 'E5', duration: 2.0 },
      { note: 'G4', duration: 2.0 }, { note: 'B4', duration: 2.0 }, { note: 'D5', duration: 2.0 }, { note: 'F#5', duration: 2.0 },
      { note: 'REST', duration: 1.0 }
    ],
    chords: [
      ['C3', 'G3', 'B3', 'E4'], ['A2', 'E3', 'G3', 'C4'],
      ['F2', 'C3', 'E3', 'A3'], ['G2', 'D3', 'F3', 'B3']
    ],
    bassNotes: ['C2', 'A1', 'F1', 'G1']
  },
  acoustic: {
    title: 'Acoustic Sunrise Folk',
    bpm: 94,
    orchestration: 'Acoustic Sunrise Fingerstyle Guitar & Folk Cello',
    instruments: ['Acoustic Folk Guitar', 'Chamber Cello', 'Warm Flute', 'Light Chimes'],
    notes: [
      { note: 'G3', duration: 1.0 }, { note: 'D4', duration: 1.0 }, { note: 'G4', duration: 1.0 }, { note: 'B4', duration: 1.0 },
      { note: 'D5', duration: 2.0 }, { note: 'B4', duration: 1.0 }, { note: 'G4', duration: 1.0 },
      { note: 'C4', duration: 1.0 }, { note: 'E4', duration: 1.0 }, { note: 'G4', duration: 1.0 }, { note: 'C5', duration: 1.0 },
      { note: 'E5', duration: 2.0 }, { note: 'C5', duration: 1.0 }, { note: 'G4', duration: 1.0 },
      { note: 'REST', duration: 1.0 }
    ],
    chords: [
      ['G2', 'D3', 'G3', 'B3'], ['E2', 'B2', 'E3', 'G3'],
      ['C3', 'G3', 'C4', 'E4'], ['D3', 'A3', 'D4', 'F#4']
    ],
    bassNotes: ['G1', 'E1', 'C2', 'D2']
  },
  piano: {
    title: 'Romantic Piano Romance',
    bpm: 68,
    orchestration: 'Concert Grand Solo, Chamber Cello & Ambient String Pad',
    instruments: ['Concert Grand Piano', 'Chamber Cello', 'Ambient Violin Pad'],
    notes: [
      { note: 'F#4', duration: 2.0 }, { note: 'A4', duration: 1.0 }, { note: 'C#5', duration: 1.0 }, { note: 'E5', duration: 4.0 },
      { note: 'D5', duration: 2.0 }, { note: 'F#5', duration: 2.0 }, { note: 'A5', duration: 4.0 },
      { note: 'G#5', duration: 2.0 }, { note: 'E5', duration: 2.0 }, { note: 'C#5', duration: 4.0 },
      { note: 'B4', duration: 2.0 }, { note: 'G#4', duration: 2.0 }, { note: 'E4', duration: 4.0 },
      { note: 'REST', duration: 1.0 }
    ],
    chords: [
      ['F#2', 'C#3', 'A3', 'E4'], ['D3', 'A3', 'D4', 'F#4'],
      ['C#3', 'G#3', 'E4', 'G#4'], ['E2', 'B2', 'E3', 'G#3']
    ],
    bassNotes: ['F#1', 'D2', 'C#2', 'E1']
  },
  ocean: {
    title: 'Gentle Ocean Harp & Waves',
    bpm: 60,
    orchestration: 'Gentle Ocean Concert Harp, Ambient Wave Pad & Crystal Celesta',
    instruments: ['Concert Harp', 'Ambient Flute Pad', 'Warm Sub-Bass', 'Crystal Celesta'],
    notes: [
      { note: 'C4', duration: 1.0 }, { note: 'E4', duration: 1.0 }, { note: 'G4', duration: 1.0 }, { note: 'B4', duration: 1.0 },
      { note: 'D5', duration: 1.0 }, { note: 'F#5', duration: 1.0 }, { note: 'A5', duration: 2.0 },
      { note: 'G5', duration: 2.0 }, { note: 'E5', duration: 2.0 }, { note: 'C5', duration: 4.0 },
      { note: 'REST', duration: 1.0 }
    ],
    chords: [
      ['C3', 'G3', 'B3', 'E4'], ['F2', 'C3', 'E3', 'A3'],
      ['A2', 'E3', 'G3', 'C4'], ['G2', 'D3', 'G3', 'B3']
    ],
    bassNotes: ['C2', 'F1', 'A1', 'G1']
  },
  festive: {
    title: 'Festive Celebration Chimes',
    bpm: 128,
    orchestration: 'Festive Celebration Brass, Piano Chords & Glockenspiel',
    instruments: ['Celebration Chimes', 'Grand Piano Chords', 'Double Bass', 'Glockenspiel'],
    notes: [
      { note: 'C5', duration: 1.0 }, { note: 'C5', duration: 0.5 }, { note: 'D5', duration: 0.5 }, { note: 'E5', duration: 1.0 }, { note: 'C5', duration: 1.0 },
      { note: 'E5', duration: 1.0 }, { note: 'C5', duration: 1.0 }, { note: 'E5', duration: 2.0 },
      { note: 'G5', duration: 2.0 }, { note: 'F5', duration: 1.0 }, { note: 'E5', duration: 1.0 }, { note: 'D5', duration: 2.0 },
      { note: 'REST', duration: 1.0 }
    ],
    chords: [
      ['C3', 'G3', 'C4', 'E4'], ['C3', 'G3', 'C4', 'E4'],
      ['G2', 'D3', 'G3', 'B3'], ['C3', 'G3', 'C4', 'E4']
    ],
    bassNotes: ['C2', 'C2', 'G1', 'C2']
  }
};

/**
 * MelodicSynthesizer
 * Professional-grade multi-instrument procedural audio engine using Web Audio API.
 * Features:
 * - Spatial Stereo Multi-Bus Panorama (Lead Center, Piano L-Center, Cello R-Center, Pluck Right)
 * - Physical Inharmonic Modeling for Music Box, Bells & Metal Tines
 * - Multi-string Unison Phasing & Hammer Strike Modeling for Grand Piano
 * - Bowed Rosin Friction, Helmholtz Cavity & Wood Formant Modeling for Violin/Cello
 * - Air Embouchure & Chiff Resonance for Wooden Concert Flutes
 * - Meend Pitch-Bending & Jawari Buzz for Sitar & Resonant Tanpura Drone
 * - True Polyphonic Harmony Accompaniment (Chords & Counterpoint Bass)
 * - Stereo Convolver Reverb with Acoustic Hall Impulse Response & Analog Studio Compressor
 */
export class MelodicSynthesizer {
  private ctx: AudioContext | null = null;
  private rootGain: GainNode | null = null;
  private isSynthesizing: boolean = false;

  // Spatial Stereo Bus Architecture
  private busInput: GainNode | null = null;
  private leadBus: GainNode | null = null;
  private pianoBus: GainNode | null = null;
  private bassBus: GainNode | null = null;
  private specialtyBus: GainNode | null = null;

  // Panners
  private leadPanner: StereoPannerNode | null = null;
  private pianoPanner: StereoPannerNode | null = null;
  private bassPanner: StereoPannerNode | null = null;
  private specialtyPanner: StereoPannerNode | null = null;

  // Master Acoustic Processing Chain
  private reverbNode: ConvolverNode | null = null;
  private wetGain: GainNode | null = null;
  private dryGain: GainNode | null = null;
  private compressorNode: DynamicsCompressorNode | null = null;
  private warmthFilter: BiquadFilterNode | null = null;

  private bpm: number = 100;
  private notes: SynthNote[] = [];
  private currentNoteIndex: number = 0;
  private nextNoteTime: number = 0;
  private timerId: any = null;

  private activeInstrument: SynthInstrument = 'celeste';
  private masterVolume: number = 0.55;
  private onNoteTriggerCallback?: (noteName: string, durationMs: number) => void;

  // Multi-Instrument Ensemble State
  private currentOccasion: string = 'birthday';
  private ensembleMode: boolean = true;
  private noteCounter: number = 0;
  private chordIndex: number = 0;

  public getAudioContext(): AudioContext | null {
    return this.ctx;
  }

  public getRootGain(): GainNode | null {
    return this.rootGain;
  }

  public getBusInput(): GainNode | null {
    return this.busInput || this.rootGain;
  }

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

  // Generate stereo acoustic concert hall impulse response with early reflections and warm air absorption
  private createImpulseResponse(ctx: AudioContext, duration = 2.0, decay = 2.2): AudioBuffer {
    const sampleRate = ctx.sampleRate;
    const length = Math.floor(sampleRate * duration);
    const impulse = ctx.createBuffer(2, length, sampleRate);
    const left = impulse.getChannelData(0);
    const right = impulse.getChannelData(1);

    // 1. Early Reflections Cluster (15ms - 80ms)
    const earlyDelays = [0.018, 0.032, 0.048, 0.065, 0.082];
    earlyDelays.forEach((delayTime, idx) => {
      const idxSample = Math.floor(delayTime * sampleRate);
      if (idxSample < length) {
        const amp = (0.35 / (idx + 1)) * (idx % 2 === 0 ? 1 : -1);
        left[idxSample] += amp;
        right[Math.min(length - 1, idxSample + 40)] += amp * 0.85;
      }
    });

    // 2. Diffuse Late Reverberation Tail with High-Frequency Air Damping
    for (let i = 0; i < length; i++) {
      const t = i / length;
      const env = Math.exp(-t * decay);
      // Frequencies above 4kHz absorb rapidly in physical timber concert halls
      const damping = Math.max(0.05, 1 - t * 0.68);
      
      left[i] += (Math.random() * 2 - 1) * env * damping * 0.8;
      // Slight stereo phase decorrelation for realistic width
      right[i] += (Math.random() * 2 - 1) * env * damping * 0.8;
    }

    return impulse;
  }

  // Initialize browser AudioContext lazily after user interaction
  private initContext() {
    if (!this.ctx) {
      const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
      this.ctx = new AudioCtxClass();

      // Master output
      this.rootGain = this.ctx.createGain();
      this.rootGain.gain.setValueAtTime(this.masterVolume, this.ctx.currentTime);
      this.rootGain.connect(this.ctx.destination);

      // Acoustic bus input (collects all panned instrument sections)
      this.busInput = this.ctx.createGain();

      // Create Stereo Panner Nodes & Sub-Buses
      const canPan = typeof this.ctx.createStereoPanner === 'function';

      this.leadBus = this.ctx.createGain();
      this.leadBus.gain.setValueAtTime(0.85, this.ctx.currentTime);
      if (canPan) {
        this.leadPanner = this.ctx.createStereoPanner();
        this.leadPanner.pan.setValueAtTime(0.0, this.ctx.currentTime); // Center
        this.leadBus.connect(this.leadPanner);
        this.leadPanner.connect(this.busInput);
      } else {
        this.leadBus.connect(this.busInput);
      }

      this.pianoBus = this.ctx.createGain();
      this.pianoBus.gain.setValueAtTime(0.75, this.ctx.currentTime);
      if (canPan) {
        this.pianoPanner = this.ctx.createStereoPanner();
        this.pianoPanner.pan.setValueAtTime(-0.25, this.ctx.currentTime); // Left-Center
        this.pianoBus.connect(this.pianoPanner);
        this.pianoPanner.connect(this.busInput);
      } else {
        this.pianoBus.connect(this.busInput);
      }

      this.bassBus = this.ctx.createGain();
      this.bassBus.gain.setValueAtTime(0.85, this.ctx.currentTime);
      if (canPan) {
        this.bassPanner = this.ctx.createStereoPanner();
        this.bassPanner.pan.setValueAtTime(0.18, this.ctx.currentTime); // Right-Center
        this.bassBus.connect(this.bassPanner);
        this.bassPanner.connect(this.busInput);
      } else {
        this.bassBus.connect(this.busInput);
      }

      this.specialtyBus = this.ctx.createGain();
      this.specialtyBus.gain.setValueAtTime(0.78, this.ctx.currentTime);
      if (canPan) {
        this.specialtyPanner = this.ctx.createStereoPanner();
        this.specialtyPanner.pan.setValueAtTime(0.35, this.ctx.currentTime); // Wide Right
        this.specialtyBus.connect(this.specialtyPanner);
        this.specialtyPanner.connect(this.busInput);
      } else {
        this.specialtyBus.connect(this.busInput);
      }

      // Master Studio Compressor (Soft analog glue)
      this.compressorNode = this.ctx.createDynamicsCompressor();
      this.compressorNode.threshold.setValueAtTime(-16, this.ctx.currentTime);
      this.compressorNode.knee.setValueAtTime(22, this.ctx.currentTime);
      this.compressorNode.ratio.setValueAtTime(2.8, this.ctx.currentTime);
      this.compressorNode.attack.setValueAtTime(0.008, this.ctx.currentTime);
      this.compressorNode.release.setValueAtTime(0.22, this.ctx.currentTime);

      // Warm analog console low-pass roll-off (eliminates harsh digital grit)
      this.warmthFilter = this.ctx.createBiquadFilter();
      this.warmthFilter.type = 'lowpass';
      this.warmthFilter.frequency.setValueAtTime(8200, this.ctx.currentTime);
      this.warmthFilter.Q.setValueAtTime(0.7, this.ctx.currentTime);

      // Convolver Reverb with warm concert hall impulse
      try {
        this.reverbNode = this.ctx.createConvolver();
        this.reverbNode.buffer = this.createImpulseResponse(this.ctx, 2.0, 2.2);

        this.wetGain = this.ctx.createGain();
        this.wetGain.gain.setValueAtTime(0.28, this.ctx.currentTime); // 28% warm concert hall air

        this.dryGain = this.ctx.createGain();
        this.dryGain.gain.setValueAtTime(0.82, this.ctx.currentTime);

        // Dry path
        this.busInput.connect(this.dryGain);
        this.dryGain.connect(this.compressorNode);

        // Wet reverb path
        this.busInput.connect(this.reverbNode);
        this.reverbNode.connect(this.wetGain);
        this.wetGain.connect(this.compressorNode);

        // Compressor -> Warmth Filter -> Root Volume -> Speakers
        this.compressorNode.connect(this.warmthFilter);
        this.warmthFilter.connect(this.rootGain);
      } catch {
        this.busInput.connect(this.rootGain);
      }
    }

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
    this.chordIndex = 0;

    const composition = MELODIES[occasionId] || MELODIES.birthday;
    this.bpm = composition.bpm;
    this.notes = composition.notes;
    this.activeInstrument = instrument;

    this.currentNoteIndex = 0;
    this.isSynthesizing = true;

    if (this.ctx) {
      this.nextNoteTime = this.ctx.currentTime + 0.08;
      this.schedulerLoop();
    }
  }

  // Lookahead Web Audio scheduler avoiding timing jitter
  private schedulerLoop() {
    if (!this.isSynthesizing || !this.ctx) return;

    const scheduleAheadTime = 0.16; // Schedule 160ms ahead
    const lookaheadInterval = 35; // Check every 35ms

    while (this.nextNoteTime < this.ctx.currentTime + scheduleAheadTime) {
      this.scheduleNextNote(this.nextNoteTime);
      this.advanceNote();
    }

    this.timerId = setTimeout(() => this.schedulerLoop(), lookaheadInterval);
  }

  private advanceNote() {
    if (this.notes.length === 0) return;

    const currentNote = this.notes[this.currentNoteIndex];
    const beatDuration = 60.0 / this.bpm;
    const durationSeconds = currentNote.duration * beatDuration;

    this.nextNoteTime += durationSeconds;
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

    if (this.onNoteTriggerCallback) {
      setTimeout(() => {
        if (this.isSynthesizing) {
          this.onNoteTriggerCallback?.(currentNote.note, durationSeconds * 1000);
        }
      }, Math.max(0, (time - this.ctx!.currentTime) * 1000));
    }

    this.noteCounter++;
    const isDownbeat = (this.noteCounter % 3 === 1) || (currentNote.duration >= 1.5);

    // 1. Primary Lead Voice (Celeste, Concert Flute, Bowed Violin, Bell, etc.)
    this.triggerLeadInstrument(freq, time, durationSeconds);

    // 2. Multi-Instrument Acoustic Ensemble Layers
    if (this.ensembleMode) {
      const composition = MELODIES[this.currentOccasion] || MELODIES.birthday;
      const chords = composition.chords;
      const bassNotes = composition.bassNotes;

      // Advance chord index rhythmically on downbeats
      if (isDownbeat && chords && chords.length > 0) {
        this.chordIndex = (this.chordIndex + 1) % chords.length;
      }

      // 2a. Grand Piano Polyphonic Chords & Arpeggio Roll
      this.triggerPianoEnsemble(freq, time, durationSeconds, chords, isDownbeat);

      // 2b. Bowed Chamber Cello & Deep Contrabass Counterpoint
      this.triggerCelloBassEnsemble(freq, time, durationSeconds, bassNotes, isDownbeat);

      // 2c. Specialty Acoustic Instrument (Concert Harp, Sitar, Glockenspiel, Spanish Guitar, Pipe Organ)
      this.triggerSpecialtyEnsemble(freq, time, durationSeconds, this.currentOccasion, isDownbeat);
    }
  }

  // ====================================================================
  // 1. LEAD INSTRUMENTS (Physical Acoustic Synthesis & Expressive Nuance)
  // ====================================================================
  private triggerLeadInstrument(freq: number, startTime: number, duration: number) {
    if (!this.ctx) return;
    const target = this.leadBus || this.busInput || this.rootGain!;

    switch (this.activeInstrument) {
      case 'celeste': {
        // Physical Metal Tine / Music Box
        // Inharmonic partials: f * 1.0, f * 2.756, f * 5.404, f * 8.93 (strike click)
        const partials = [
          { mult: 1.0, gain: 0.70, decay: duration * 2.2, type: 'sine' as OscillatorType },
          { mult: 2.756, gain: 0.26, decay: duration * 1.2, type: 'sine' as OscillatorType },
          { mult: 5.404, gain: 0.12, decay: duration * 0.6, type: 'sine' as OscillatorType },
          { mult: 8.93, gain: 0.18, decay: 0.035, type: 'triangle' as OscillatorType } // Strike transient
        ];

        partials.forEach((p) => {
          const osc = this.ctx!.createOscillator();
          const gain = this.ctx!.createGain();
          osc.type = p.type;
          osc.frequency.setValueAtTime(freq * p.mult, startTime);

          gain.gain.setValueAtTime(0, startTime);
          gain.gain.linearRampToValueAtTime(p.gain, startTime + 0.003); // Instant physical hammer
          gain.gain.exponentialRampToValueAtTime(0.0005, startTime + p.decay);

          osc.connect(gain);
          gain.connect(target);
          osc.start(startTime);
          osc.stop(startTime + p.decay + 0.05);
        });
        break;
      }

      case 'flute': {
        // Wooden Concert Flute: Air column fundamental, soft octave overtone & delayed singing vibrato
        const osc1 = this.ctx.createOscillator();
        const osc2 = this.ctx.createOscillator();
        const fluteGain = this.ctx.createGain();
        const bodyFilter = this.ctx.createBiquadFilter();

        osc1.type = 'sine';
        osc1.frequency.setValueAtTime(freq, startTime);

        osc2.type = 'triangle';
        osc2.frequency.setValueAtTime(freq * 2, startTime); // Gentle octave air harmonic

        // Expressive Delayed Vibrato (5.3 Hz)
        const vibratoLfo = this.ctx.createOscillator();
        const vibratoGain = this.ctx.createGain();
        vibratoLfo.frequency.setValueAtTime(5.3, startTime);
        vibratoGain.gain.setValueAtTime(0, startTime);
        vibratoGain.gain.linearRampToValueAtTime(0, startTime + 0.10); // Stillness at note start
        vibratoGain.gain.linearRampToValueAtTime(freq * 0.018, startTime + Math.min(duration, 0.45)); // Swelling vibrato
        vibratoLfo.connect(vibratoGain);
        vibratoGain.connect(osc1.frequency);
        vibratoLfo.start(startTime);
        vibratoLfo.stop(startTime + duration * 1.5);

        // Body Formant Bandpass
        bodyFilter.type = 'bandpass';
        bodyFilter.frequency.setValueAtTime(Math.min(3200, Math.max(650, freq * 1.5)), startTime);
        bodyFilter.Q.setValueAtTime(1.6, startTime);

        // Breath attack envelope (55ms ramp)
        fluteGain.gain.setValueAtTime(0, startTime);
        fluteGain.gain.linearRampToValueAtTime(0.48, startTime + 0.055);
        fluteGain.gain.setValueAtTime(0.42, startTime + duration * 0.75);
        fluteGain.gain.exponentialRampToValueAtTime(0.001, startTime + duration * 1.3);

        const subGain = this.ctx.createGain();
        subGain.gain.setValueAtTime(0.12, startTime);

        osc1.connect(fluteGain);
        osc2.connect(subGain);
        subGain.connect(fluteGain);
        fluteGain.connect(bodyFilter);
        bodyFilter.connect(target);

        osc1.start(startTime);
        osc2.start(startTime);
        osc1.stop(startTime + duration * 1.4);
        osc2.stop(startTime + duration * 1.4);
        break;
      }

      case 'violin': {
        // Concert Solo Violin: Rosin bow friction attack, dual wood/spruce formants, expressive delayed vibrato
        const sawOsc = this.ctx.createOscillator();
        const subOsc = this.ctx.createOscillator();
        const violinGain = this.ctx.createGain();
        const woodCavity = this.ctx.createBiquadFilter();
        const spruceBridge = this.ctx.createBiquadFilter();
        const highRollOff = this.ctx.createBiquadFilter();

        sawOsc.type = 'sawtooth';
        sawOsc.frequency.setValueAtTime(freq, startTime);

        subOsc.type = 'triangle';
        subOsc.frequency.setValueAtTime(freq, startTime);

        // Expressive human vibrato (5.6 Hz) ramping smoothly
        const vibratoLfo = this.ctx.createOscillator();
        const vibratoGain = this.ctx.createGain();
        vibratoLfo.frequency.setValueAtTime(5.6, startTime);
        vibratoGain.gain.setValueAtTime(0, startTime);
        vibratoGain.gain.linearRampToValueAtTime(0, startTime + 0.08);
        vibratoGain.gain.linearRampToValueAtTime(freq * 0.02, startTime + Math.min(duration, 0.42)); // 2% pitch nuance
        vibratoLfo.connect(vibratoGain);
        vibratoGain.connect(sawOsc.frequency);
        vibratoLfo.start(startTime);
        vibratoLfo.stop(startTime + duration * 1.6);

        // Formant 1: Wood body air resonance (480 Hz)
        woodCavity.type = 'peaking';
        woodCavity.frequency.setValueAtTime(480, startTime);
        woodCavity.gain.setValueAtTime(4.5, startTime);
        woodCavity.Q.setValueAtTime(2.4, startTime);

        // Formant 2: Spruce bridge presence peak (2200 Hz)
        spruceBridge.type = 'peaking';
        spruceBridge.frequency.setValueAtTime(2200, startTime);
        spruceBridge.gain.setValueAtTime(6.0, startTime);
        spruceBridge.Q.setValueAtTime(2.0, startTime);

        // High frequency smooth roll-off (warm strings)
        highRollOff.type = 'lowpass';
        highRollOff.frequency.setValueAtTime(4200, startTime);

        // Horsehair bow draw envelope
        violinGain.gain.setValueAtTime(0, startTime);
        violinGain.gain.linearRampToValueAtTime(0.44, startTime + 0.07);
        violinGain.gain.setValueAtTime(0.38, startTime + duration * 0.75);
        violinGain.gain.exponentialRampToValueAtTime(0.001, startTime + duration * 1.5);

        sawOsc.connect(woodCavity);
        subOsc.connect(woodCavity);
        woodCavity.connect(spruceBridge);
        spruceBridge.connect(highRollOff);
        highRollOff.connect(violinGain);
        violinGain.connect(target);

        sawOsc.start(startTime);
        subOsc.start(startTime);
        sawOsc.stop(startTime + duration * 1.6);
        subOsc.stop(startTime + duration * 1.6);
        break;
      }

      case 'chime': {
        // Symphonic Campanella / Cathedral Chimes: Dual detuned bells + minor-third bell ring
        const oscA = this.ctx.createOscillator();
        const oscB = this.ctx.createOscillator();
        const oscRing = this.ctx.createOscillator();
        const chimeGain = this.ctx.createGain();

        oscA.type = 'sine';
        oscB.type = 'triangle';
        oscA.frequency.setValueAtTime(freq, startTime);
        oscB.frequency.setValueAtTime(freq * 1.0028, startTime); // 4.5-cent physical acoustic chorusing

        oscRing.type = 'sine';
        oscRing.frequency.setValueAtTime(freq * 2.76, startTime); // Quint bell mode

        const ringGain = this.ctx.createGain();
        ringGain.gain.setValueAtTime(0.18, startTime);

        chimeGain.gain.setValueAtTime(0, startTime);
        chimeGain.gain.linearRampToValueAtTime(0.66, startTime + 0.005);
        chimeGain.gain.exponentialRampToValueAtTime(0.001, startTime + duration * 2.5);

        oscA.connect(chimeGain);
        oscB.connect(chimeGain);
        oscRing.connect(ringGain);
        ringGain.connect(chimeGain);
        chimeGain.connect(target);

        oscA.start(startTime);
        oscB.start(startTime);
        oscRing.start(startTime);
        oscA.stop(startTime + duration * 2.6);
        oscB.stop(startTime + duration * 2.6);
        oscRing.stop(startTime + duration * 1.6);
        break;
      }

      case 'ambient': {
        // Warm Chamber Strings & Woodwind Pad
        const osc = this.ctx.createOscillator();
        const oscGain = this.ctx.createGain();
        const padFilter = this.ctx.createBiquadFilter();

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq, startTime);

        padFilter.type = 'lowpass';
        padFilter.frequency.setValueAtTime(650, startTime);
        padFilter.frequency.linearRampToValueAtTime(2200, startTime + 0.15);
        padFilter.frequency.exponentialRampToValueAtTime(1100, startTime + duration);

        oscGain.gain.setValueAtTime(0, startTime);
        oscGain.gain.linearRampToValueAtTime(0.38, startTime + 0.1);
        oscGain.gain.exponentialRampToValueAtTime(0.005, startTime + duration * 1.2);

        osc.connect(padFilter);
        padFilter.connect(oscGain);
        oscGain.connect(target);

        osc.start(startTime);
        osc.stop(startTime + duration * 1.3);
        break;
      }

      case 'arcade': {
        // Warm Nostalgic Chiptune with Tape Lowpass Filter
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const filter = this.ctx.createBiquadFilter();

        osc.type = 'square';
        osc.frequency.setValueAtTime(freq, startTime);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(4200, startTime);

        gain.gain.setValueAtTime(0, startTime);
        gain.gain.linearRampToValueAtTime(0.28, startTime + 0.004);
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration * 0.85);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(target);

        osc.start(startTime);
        osc.stop(startTime + duration * 0.9);
        break;
      }
    }
  }

  // ====================================================================
  // 2. GRAND PIANO ENSEMBLE (Polyphonic Chords, Unison Phasing & Hammer)
  // ====================================================================
  private triggerPianoEnsemble(
    freq: number,
    startTime: number,
    duration: number,
    chords?: string[][],
    isDownbeat: boolean = false
  ) {
    if (!this.ctx) return;
    const target = this.pianoBus || this.busInput || this.rootGain!;

    // Resolve chord notes: Use defined song chords if available; otherwise resolve warm triad
    let chordNotes: number[] = [];
    if (chords && chords.length > 0) {
      const activeChordStrings = chords[this.chordIndex % chords.length];
      chordNotes = activeChordStrings.map(n => noteToFreq(n)).filter(f => f > 0);
    }

    if (chordNotes.length === 0) {
      // Harmonic fallback: Root + Major/Minor Third + Fifth
      const root = freq > 400 ? freq * 0.5 : freq * 0.75;
      chordNotes = [root, root * 1.2599, root * 1.4983];
    }

    // Play chord with humanized 18ms finger roll
    chordNotes.forEach((cFreq, idx) => {
      const noteDelay = idx * 0.018; // 18ms human strum roll
      const noteStart = startTime + noteDelay;

      // 1. Dual unison detuned string oscillators (authentic acoustic unison phasing)
      const oscA = this.ctx!.createOscillator();
      const oscB = this.ctx!.createOscillator();
      const pGain = this.ctx!.createGain();
      const hammerFilter = this.ctx!.createBiquadFilter();

      oscA.type = 'triangle';
      oscB.type = 'sine';
      oscA.frequency.setValueAtTime(cFreq * 1.0012, noteStart);
      oscB.frequency.setValueAtTime(cFreq * 0.9988, noteStart);

      // 2. Felt hammer strike transient (opens bright and damps exponentially)
      hammerFilter.type = 'lowpass';
      hammerFilter.frequency.setValueAtTime(isDownbeat ? 2400 : 1800, noteStart);
      hammerFilter.frequency.exponentialRampToValueAtTime(650, noteStart + duration * 0.9);

      const vel = (isDownbeat ? 0.16 : 0.11) / Math.max(1, chordNotes.length * 0.65);
      pGain.gain.setValueAtTime(0, noteStart);
      pGain.gain.linearRampToValueAtTime(vel, noteStart + 0.005); // Struck hammer
      pGain.gain.exponentialRampToValueAtTime(0.0005, noteStart + Math.max(0.4, duration * 1.6));

      oscA.connect(hammerFilter);
      oscB.connect(hammerFilter);
      hammerFilter.connect(pGain);
      pGain.connect(target);

      oscA.start(noteStart);
      oscB.start(noteStart);
      oscA.stop(noteStart + Math.max(0.45, duration * 1.7));
      oscB.stop(noteStart + Math.max(0.45, duration * 1.7));
    });
  }

  // ====================================================================
  // 3. BOWED CHAMBER CELLO & CONTRABASS (Warm Wooden Low-End Foundation)
  // ====================================================================
  private triggerCelloBassEnsemble(
    freq: number,
    startTime: number,
    duration: number,
    bassNotes?: string[],
    isDownbeat: boolean = false
  ) {
    if (!this.ctx) return;
    if (!isDownbeat && duration < 0.9) return; // Bass anchors measures and held notes
    const target = this.bassBus || this.busInput || this.rootGain!;

    // Resolve bass frequency
    let bassFreq = 0;
    if (bassNotes && bassNotes.length > 0) {
      const bStr = bassNotes[this.chordIndex % bassNotes.length];
      bassFreq = noteToFreq(bStr);
    }
    if (bassFreq <= 0) {
      bassFreq = freq;
      while (bassFreq > 140) {
        bassFreq *= 0.5;
      }
    }

    const celloOsc = this.ctx.createOscillator();
    const celloSub = this.ctx.createOscillator();
    const celloGain = this.ctx.createGain();
    const bodyFilter = this.ctx.createBiquadFilter();

    // Natural 4.8 Hz cello bow vibrato
    const vibratoLfo = this.ctx.createOscillator();
    const vibratoGain = this.ctx.createGain();
    vibratoLfo.frequency.setValueAtTime(4.8, startTime);
    vibratoGain.gain.setValueAtTime(bassFreq * 0.014, startTime);
    vibratoLfo.connect(vibratoGain);
    vibratoGain.connect(celloOsc.frequency);

    celloOsc.type = 'sawtooth';
    celloSub.type = 'triangle';
    celloOsc.frequency.setValueAtTime(bassFreq, startTime);
    celloSub.frequency.setValueAtTime(bassFreq * 0.5, startTime); // Deep contrabass sub

    // Cello wood body cavity filter (480 Hz)
    bodyFilter.type = 'lowpass';
    bodyFilter.frequency.setValueAtTime(480, startTime);
    bodyFilter.Q.setValueAtTime(1.8, startTime);

    const bVol = isDownbeat ? 0.22 : 0.14;
    celloGain.gain.setValueAtTime(0, startTime);
    celloGain.gain.linearRampToValueAtTime(bVol, startTime + 0.065); // Tactile bow stroke draw
    celloGain.gain.exponentialRampToValueAtTime(0.0008, startTime + duration * 1.4);

    const subGain = this.ctx.createGain();
    subGain.gain.setValueAtTime(0.4, startTime);

    celloOsc.connect(bodyFilter);
    celloSub.connect(subGain);
    subGain.connect(bodyFilter);
    bodyFilter.connect(celloGain);
    celloGain.connect(target);

    vibratoLfo.start(startTime);
    celloOsc.start(startTime);
    celloSub.start(startTime);
    vibratoLfo.stop(startTime + duration * 1.5);
    celloOsc.stop(startTime + duration * 1.5);
    celloSub.stop(startTime + duration * 1.5);
  }

  // ====================================================================
  // 4. SPECIALTY ACOUSTIC LAYER (Harp, Sitar, Glockenspiel, Guitar, Organ)
  // ====================================================================
  private triggerSpecialtyEnsemble(
    freq: number,
    startTime: number,
    duration: number,
    occasion: string,
    isDownbeat: boolean
  ) {
    if (!this.ctx) return;
    const target = this.specialtyBus || this.busInput || this.rootGain!;
    const occ = (occasion || '').toLowerCase();

    if (occ.includes('diwali') || occ.includes('deepawali')) {
      // Indian Classical Sitar & Tanpura Drone
      // 1. Plucked Sitar with Meend Pitch-Bend and Jawari Buzz
      const sitarOsc = this.ctx.createOscillator();
      const sitarGain = this.ctx.createGain();
      const jawariFilter = this.ctx.createBiquadFilter();

      sitarOsc.type = 'triangle';
      // Meend ornament: start 35 cents flat and glide smoothly to pitch
      sitarOsc.frequency.setValueAtTime(freq * 0.98, startTime);
      sitarOsc.frequency.exponentialRampToValueAtTime(freq, startTime + 0.075);

      // Jawari buzzing overtone
      jawariFilter.type = 'bandpass';
      jawariFilter.frequency.setValueAtTime(freq * 2.14, startTime);
      jawariFilter.Q.setValueAtTime(3.4, startTime);

      sitarGain.gain.setValueAtTime(0, startTime);
      sitarGain.gain.linearRampToValueAtTime(0.24, startTime + 0.006);
      sitarGain.gain.exponentialRampToValueAtTime(0.001, startTime + duration * 1.3);

      sitarOsc.connect(jawariFilter);
      jawariFilter.connect(sitarGain);
      sitarGain.connect(target);

      sitarOsc.start(startTime);
      sitarOsc.stop(startTime + duration * 1.4);

      // 2. Resonant Tanpura Drone (Sa-Pa, C2 & G2) on downbeat
      if (isDownbeat) {
        [freq * 0.5, freq * 0.75].forEach((dFreq, idx) => {
          const droneOsc = this.ctx!.createOscillator();
          const droneGain = this.ctx!.createGain();
          droneOsc.type = 'sine';
          droneOsc.frequency.setValueAtTime(dFreq, startTime + idx * 0.05);

          droneGain.gain.setValueAtTime(0, startTime + idx * 0.05);
          droneGain.gain.linearRampToValueAtTime(0.14, startTime + idx * 0.05 + 0.12);
          droneGain.gain.exponentialRampToValueAtTime(0.0005, startTime + duration * 2.2);

          droneOsc.connect(droneGain);
          droneGain.connect(target);
          droneOsc.start(startTime + idx * 0.05);
          droneOsc.stop(startTime + duration * 2.3);
        });
      }
    } else if (occ.includes('wedding') || occ.includes('anniversary') || occ.includes('ocean')) {
      // Concert Harp Rolled Arpeggios
      const harpFreqs = [freq * 0.5, freq, freq * 1.5];
      harpFreqs.forEach((hFreq, idx) => {
        const harpOsc = this.ctx!.createOscillator();
        const harpGain = this.ctx!.createGain();
        const harpFilter = this.ctx!.createBiquadFilter();

        harpOsc.type = 'triangle';
        harpOsc.frequency.setValueAtTime(hFreq, startTime + idx * 0.025);

        harpFilter.type = 'lowpass';
        harpFilter.frequency.setValueAtTime(3200, startTime + idx * 0.025);

        harpGain.gain.setValueAtTime(0, startTime + idx * 0.025);
        harpGain.gain.linearRampToValueAtTime(0.14, startTime + idx * 0.025 + 0.004);
        harpGain.gain.exponentialRampToValueAtTime(0.0008, startTime + idx * 0.025 + duration * 1.5);

        harpOsc.connect(harpFilter);
        harpFilter.connect(harpGain);
        harpGain.connect(target);

        harpOsc.start(startTime + idx * 0.025);
        harpOsc.stop(startTime + idx * 0.025 + duration * 1.6);
      });
    } else if (occ.includes('christmas') || occ.includes('goodluck') || occ.includes('festive')) {
      // Silver Sleigh Glockenspiel Sparkle
      const glockOsc = this.ctx.createOscillator();
      const glockGain = this.ctx.createGain();
      glockOsc.type = 'sine';
      glockOsc.frequency.setValueAtTime(freq * 2.0, startTime); // Crystal high octave chime

      glockGain.gain.setValueAtTime(0, startTime);
      glockGain.gain.linearRampToValueAtTime(0.16, startTime + 0.002);
      glockGain.gain.exponentialRampToValueAtTime(0.0005, startTime + duration * 1.6);

      glockOsc.connect(glockGain);
      glockGain.connect(target);
      glockOsc.start(startTime);
      glockOsc.stop(startTime + duration * 1.7);
    } else if (occ.includes('halloween')) {
      // Gothic Cathedral Pipe Organ Flue Voice
      const organOsc = this.ctx.createOscillator();
      const organSub = this.ctx.createOscillator();
      const organGain = this.ctx.createGain();
      const organFilter = this.ctx.createBiquadFilter();

      organOsc.type = 'sawtooth';
      organSub.type = 'square';
      organOsc.frequency.setValueAtTime(freq * 0.5, startTime);
      organSub.frequency.setValueAtTime(freq, startTime);

      organFilter.type = 'lowpass';
      organFilter.frequency.setValueAtTime(1400, startTime);

      organGain.gain.setValueAtTime(0, startTime);
      organGain.gain.linearRampToValueAtTime(0.16, startTime + 0.04);
      organGain.gain.exponentialRampToValueAtTime(0.001, startTime + duration * 1.15);

      organOsc.connect(organFilter);
      organSub.connect(organFilter);
      organFilter.connect(organGain);
      organGain.connect(target);

      organOsc.start(startTime);
      organSub.start(startTime);
      organOsc.stop(startTime + duration * 1.25);
      organSub.stop(startTime + duration * 1.25);
    } else if (occ.includes('thankyou') || occ.includes('acoustic') || occ.includes('getwell')) {
      // Spanish Classical Nylon Guitar Soundhole Resonance
      const guitarOsc = this.ctx.createOscillator();
      const guitarGain = this.ctx.createGain();
      const guitarFilter = this.ctx.createBiquadFilter();

      guitarOsc.type = 'triangle';
      guitarOsc.frequency.setValueAtTime(freq, startTime);

      guitarFilter.type = 'bandpass';
      guitarFilter.frequency.setValueAtTime(880, startTime); // Soundhole formant
      guitarFilter.Q.setValueAtTime(1.8, startTime);

      guitarGain.gain.setValueAtTime(0, startTime);
      guitarGain.gain.linearRampToValueAtTime(0.18, startTime + 0.005);
      guitarGain.gain.exponentialRampToValueAtTime(0.0008, startTime + duration * 1.2);

      guitarOsc.connect(guitarFilter);
      guitarFilter.connect(guitarGain);
      guitarGain.connect(target);

      guitarOsc.start(startTime);
      guitarOsc.stop(startTime + duration * 1.3);
    } else if (occ.includes('graduation') || occ.includes('congratulations')) {
      // Orchestral Brass Fanfare Swell
      const hornOsc = this.ctx.createOscillator();
      const hornGain = this.ctx.createGain();
      const hornFilter = this.ctx.createBiquadFilter();

      hornOsc.type = 'sawtooth';
      hornOsc.frequency.setValueAtTime(freq * 0.5, startTime);

      hornFilter.type = 'lowpass';
      hornFilter.frequency.setValueAtTime(1900, startTime);
      hornFilter.frequency.exponentialRampToValueAtTime(950, startTime + duration);

      hornGain.gain.setValueAtTime(0, startTime);
      hornGain.gain.linearRampToValueAtTime(0.16, startTime + 0.035);
      hornGain.gain.exponentialRampToValueAtTime(0.001, startTime + duration * 1.05);

      hornOsc.connect(hornFilter);
      hornFilter.connect(hornGain);
      hornGain.connect(target);

      hornOsc.start(startTime);
      hornOsc.stop(startTime + duration * 1.15);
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

  // ====================================================================
  // 5. PROCEDURAL SOUND EFFECTS (Bats, Skeleton, Ghost, Thunder, etc.)
  // ====================================================================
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
          const clatterFreqs = [1250, 1050, 1400, 890, 1150, 780];
          clatterFreqs.forEach((c嘍freq, idx) => {
            const delay = idx * 0.055;
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            osc.type = 'triangle';
            osc.frequency.setValueAtTime(c嘍freq, now + delay);
            osc.frequency.exponentialRampToValueAtTime(c嘍freq * 0.8, now + delay + 0.04);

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
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          const lfo = ctx.createOscillator();
          const lfoGain = ctx.createGain();

          lfo.frequency.setValueAtTime(5.5, now);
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
          const chord = [293.66, 349.23, 415.30, 493.88, 587.33];
          chord.forEach((cFreq, idx) => {
            const delay = idx * 0.07;
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            osc.type = 'sine';
            osc.frequency.setValueAtTime(cFreq, now + delay);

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

  public playCelebrationHorns() {
    this.initContext();
    if (!this.ctx || !this.rootGain) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;

    try {
      const fanfareNotes = [
        { note: 'G4', freq: 392.00, time: 0.0, dur: 0.14 },
        { note: 'C5', freq: 523.25, time: 0.14, dur: 0.14 },
        { note: 'E5', freq: 659.25, time: 0.28, dur: 0.16 },
        { note: 'G5', freq: 783.99, time: 0.44, dur: 0.95 },
        { note: 'E5_harm', freq: 659.25, time: 0.44, dur: 0.95 },
        { note: 'C5_harm', freq: 523.25, time: 0.44, dur: 0.95 }
      ];

      fanfareNotes.forEach((fn) => {
        const startTime = now + fn.time;
        const dur = fn.dur;

        const osc1 = ctx.createOscillator();
        osc1.type = 'sawtooth';
        osc1.frequency.setValueAtTime(fn.freq, startTime);

        const osc2 = ctx.createOscillator();
        osc2.type = 'sawtooth';
        osc2.frequency.setValueAtTime(fn.freq * 1.004, startTime);

        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.Q.setValueAtTime(3.2, startTime);
        filter.frequency.setValueAtTime(450, startTime);
        filter.frequency.exponentialRampToValueAtTime(2600, startTime + 0.035);
        filter.frequency.exponentialRampToValueAtTime(1400, startTime + dur);

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0, startTime);
        gain.gain.linearRampToValueAtTime(0.35, startTime + 0.025);
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + dur);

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

  public playConfettiPop() {
    this.initContext();
    if (!this.ctx || !this.rootGain) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;

    try {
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

      const chimeFreqs = [1046.50, 1318.51, 1567.98, 2093.00];
      chimeFreqs.forEach((f, idx) => {
        const chimeOsc = ctx.createOscillator();
        const chimeGain = ctx.createGain();
        chimeOsc.type = 'sine';
        chimeOsc.frequency.setValueAtTime(f, now + 0.05 + idx * 0.04);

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

  public playCheerChime() {
    this.initContext();
    if (!this.ctx || !this.rootGain) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;

    try {
      const sunshineChord = [523.25, 659.25, 783.99, 987.77, 1046.50];
      sunshineChord.forEach((f, idx) => {
        const delay = idx * 0.08;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, now + delay);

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

export const globalSynth = new MelodicSynthesizer();
