// Web Audio API Procedural Music Synthesizer & 3-Piece Live Band Performance Engine
// High-fidelity physical modeling, multi-instrument acoustic trio voicing, stereo spatial panorama,
// independent rhythm section clock (Walking Bass, Comping/Arpeggiator, Acoustic Timekeeper), and concert hall acoustics.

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

export type GrooveStyle =
  | 'swing'      // Jazz Swing Trio: Walking Upright Bass, Swing Piano Comping, Brushed Snare
  | 'classical'  // Royal Chamber Classical Trio: Bowed Cello, Cascading Harp Arpeggios, Grand Piano
  | 'ballad'     // Romantic Impressionist Trio: Deep Upright Bass, Felt Piano, Soft Shaker
  | 'fanfare'    // Celebration Brass Trio: Driving Bass, Grand Piano, Timpani & Snare
  | 'gothic'     // Gothic Chamber Trio: Pizzicato Contrabass, Spooky Harpsichord Arpeggios, Clockwork Tick
  | 'indian'     // Classical Indian Ensemble Trio: Tanpura Drone, Sitar Chikari Strum, Tabla Bols
  | 'folk'       // Fingerstyle Folk Trio: Alternating Bass, Acoustic Guitar Plucks, Wooden Shaker
  | 'lofi'       // Vintage Lofi Jazz Trio: Deep Sub-Bass, Rhodes Piano Tremolo, Vinyl Rimshot
  | 'ocean'      // Serene Ambient Trio: Ocean Sub-Bass, Wave Harp Arpeggios, Foam Shaker
  | 'festive';   // Celebratory Pop Trio: Upbeat Bass, Grand Piano, Tambourine & Snare

export interface MelodyTrack {
  title: string;
  bpm: number;
  timeSignature?: [number, number]; // [beatsPerMeasure, beatUnit], default [4, 4]
  orchestration: string;
  instruments: string[];
  grooveStyle: GrooveStyle;
  notes: SynthNote[];
  chords: string[][]; // Multi-note chord voicings for each harmonic measure
  bassNotes: string[]; // Bassline or walking bass notes
}

export const MELODIES: Record<string, MelodyTrack> = {
  birthday: {
    title: 'Happy Birthday to You',
    bpm: 116,
    timeSignature: [4, 4],
    orchestration: 'Jazz Swing Trio: Upright Walking Bass, Swing Piano & Brushed Snare',
    instruments: ['Music Box Celeste / Vibes', 'Swing Piano Chords', 'Upright Walking Bass', 'Brushed Snare'],
    grooveStyle: 'swing',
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
      ['A3', 'C4', 'E4', 'G4'],   // Fmaj7 rootless voicing
      ['G3', 'Bb3', 'C4', 'E4'],  // C7
      ['G3', 'Bb3', 'C4', 'E4'],  // C7
      ['A3', 'C4', 'E4', 'G4'],   // Fmaj7
      ['A3', 'C4', 'Eb4', 'G4'],  // F7
      ['Bb3', 'D4', 'F4', 'A4'],  // Bbmaj7
      ['A3', 'C4', 'E4', 'G4'],   // Fmaj7
      ['G3', 'Bb3', 'C4', 'E4'],  // C7
      ['A3', 'C4', 'F4', 'A4']    // F6/9
    ],
    bassNotes: [
      'F2', 'A2', 'C3', 'Eb2',
      'C2', 'E2', 'G2', 'Bb2',
      'C2', 'E2', 'G2', 'Bb2',
      'F2', 'A2', 'C3', 'D3',
      'F2', 'A2', 'C3', 'Eb3',
      'Bb1', 'D2', 'F2', 'Ab2',
      'F2', 'A2', 'C3', 'D3',
      'C2', 'E2', 'G2', 'C3',
      'F2', 'A2', 'C3', 'F2'
    ]
  },
  wedding: {
    title: 'Pachelbel Canon in D (Serene)',
    bpm: 72,
    timeSignature: [4, 4],
    orchestration: 'Royal Chamber Trio: Bowed Cello, Concert Harp & Grand Piano',
    instruments: ['Lyrical Chamber Violin', 'Concert Harp Arpeggios', 'Bowed Chamber Cello', 'Grand Piano Chords'],
    grooveStyle: 'classical',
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
      ['D3', 'F#3', 'A3', 'D4'],
      ['A2', 'E3', 'A3', 'C#4'],
      ['B2', 'F#3', 'B3', 'D4'],
      ['F#2', 'C#3', 'F#3', 'A3'],
      ['G2', 'D3', 'G3', 'B3'],
      ['D3', 'A3', 'D4', 'F#4'],
      ['G2', 'D3', 'G3', 'B3'],
      ['A2', 'E3', 'A3', 'C#4']
    ],
    bassNotes: ['D2', 'A1', 'B1', 'F#1', 'G1', 'D1', 'G1', 'A1']
  },
  anniversary: {
    title: 'Clair de Lune (Romance)',
    bpm: 68,
    timeSignature: [4, 4],
    orchestration: 'Romantic Impressionist Trio: Upright Bass, Felt Grand Piano & Moonlit Bells',
    instruments: ['Concert Grand Piano', 'Chamber Cello', 'Warm Flute', 'Moonlit Music Box'],
    grooveStyle: 'ballad',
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
      ['Db3', 'Ab3', 'C4', 'Eb4', 'F4'],
      ['Gb2', 'Db3', 'F3', 'Bb3', 'Db4'],
      ['Eb2', 'Bb2', 'Eb3', 'G3', 'Bb3'],
      ['Ab2', 'Eb3', 'Gb3', 'C4', 'Eb4'],
      ['Db3', 'Ab3', 'C4', 'Eb4', 'F4'],
      ['Gb2', 'Db3', 'F3', 'Bb3', 'Db4'],
      ['Eb2', 'Bb2', 'Eb3', 'G3', 'Bb3'],
      ['Db2', 'Ab2', 'Db3', 'F3', 'Ab3']
    ],
    bassNotes: ['Db2', 'Gb1', 'Eb2', 'Ab1', 'Db2', 'Gb1', 'Eb2', 'Db1']
  },
  congratulations: {
    title: 'Beethoven Ode to Joy',
    bpm: 124,
    timeSignature: [4, 4],
    orchestration: 'Celebration Trio: Triumphant Brass Fanfare, Grand Piano & Timpani Bass',
    instruments: ['Orchestral Brass Fanfare', 'Celebration Glockenspiel', 'Grand Piano Chords', 'Timpani Bass'],
    grooveStyle: 'fanfare',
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
  thanksgiving: {
    title: 'Autumn Hearth Folk Waltz',
    bpm: 84,
    timeSignature: [4, 4],
    orchestration: 'Warm Harvest Trio: Acoustic Guitar, Fingerstyle Harp & Upright Bass',
    instruments: ['Warm Acoustic Guitar', 'Harvest Harp Arpeggios', 'Upright Bass', 'Soft Autumn Shaker'],
    grooveStyle: 'folk',
    notes: [
      { note: 'D4', duration: 1.5 }, { note: 'F#4', duration: 0.5 }, { note: 'A4', duration: 1.0 }, { note: 'G4', duration: 1.0 },
      { note: 'F#4', duration: 1.5 }, { note: 'E4', duration: 0.5 }, { note: 'D4', duration: 2.0 },
      { note: 'B3', duration: 1.0 }, { note: 'D4', duration: 1.0 }, { note: 'G4', duration: 1.0 }, { note: 'F#4', duration: 1.0 },
      { note: 'E4', duration: 2.0 }, { note: 'A4', duration: 2.0 },
      { note: 'D5', duration: 1.5 }, { note: 'C#5', duration: 0.5 }, { note: 'B4', duration: 1.0 }, { note: 'A4', duration: 1.0 },
      { note: 'G4', duration: 1.5 }, { note: 'F#4', duration: 0.5 }, { note: 'E4', duration: 2.0 },
      { note: 'F#4', duration: 1.0 }, { note: 'A4', duration: 1.0 }, { note: 'E4', duration: 1.0 }, { note: 'F#4', duration: 1.0 },
      { note: 'D4', duration: 3.0 },
      { note: 'REST', duration: 1.0 }
    ],
    chords: [
      ['D3', 'A3', 'D4', 'F#4'], ['B2', 'F#3', 'B3', 'D4'],
      ['G2', 'D3', 'G3', 'B3'], ['A2', 'E3', 'A3', 'C#4'],
      ['D3', 'A3', 'D4', 'F#4'], ['G2', 'D3', 'G3', 'B3'],
      ['A2', 'E3', 'G3', 'C#4'], ['D3', 'A3', 'D4', 'F#4']
    ],
    bassNotes: ['D2', 'B1', 'G1', 'A1', 'D2', 'G1', 'A1', 'D2']
  },
  christmas: {
    title: 'Jingle Bells Holiday Swing',
    bpm: 136,
    timeSignature: [4, 4],
    orchestration: 'Holiday Jazz Trio: Festive Upright Bass, Swing Piano & Sleigh Bells',
    instruments: ['Silver Sleigh Celesta', 'Holiday Jazz Piano', 'Upright Walking Bass', 'Silver Sleigh Bells'],
    grooveStyle: 'swing',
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
      ['C3', 'E3', 'G3', 'B3'], ['C3', 'E3', 'G3', 'B3'],
      ['C3', 'E3', 'G3', 'B3'], ['C3', 'E3', 'G3', 'B3'],
      ['F2', 'C3', 'F3', 'A3', 'C4'], ['C3', 'E3', 'G3', 'B3'],
      ['G2', 'D3', 'F3', 'B3', 'D4'], ['C3', 'E3', 'G3', 'C4']
    ],
    bassNotes: [
      'C2', 'E2', 'G2', 'B2',
      'C2', 'E2', 'G2', 'A2',
      'F2', 'A2', 'C3', 'D3',
      'G2', 'B2', 'D3', 'B2',
      'C2', 'E2', 'G2', 'C3'
    ]
  },
  halloween: {
    title: 'Spooky Haunted Eve (Gothic Chamber)',
    bpm: 104,
    timeSignature: [4, 4],
    orchestration: 'Gothic Chamber Trio: Contrabass Ostinato, Spooky Harpsichord & Cathedral Organ',
    instruments: ['Cathedral Pipe Organ / Theremin', 'Spooky Harpsichord', 'Pizzicato Contrabass', 'Muted Clockwork Percussion'],
    grooveStyle: 'gothic',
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
      ['D2', 'A2', 'D3', 'F3'],
      ['G2', 'D3', 'G3', 'Bb3'],
      ['A2', 'E3', 'G3', 'C#4'],
      ['D2', 'A2', 'D3', 'F3'],
      ['Bb1', 'F2', 'Bb2', 'D3'],
      ['A1', 'E2', 'A2', 'C#3'],
      ['D1', 'A1', 'D2', 'F2']
    ],
    bassNotes: ['D1', 'F1', 'Ab1', 'A1', 'G1', 'Bb1', 'C#2', 'D2', 'Bb1', 'A1', 'D1']
  },
  getwell: {
    title: 'Gymnopédie No. 1 (Therapeutic)',
    bpm: 64,
    timeSignature: [3, 4],
    orchestration: 'Therapeutic Impressionist Trio: Deep Contrabass, Felt Piano & Concert Harp',
    instruments: ['Healing Concert Harp', 'Felt Upright Piano', 'Bowed Cello', 'Wooden Flute'],
    grooveStyle: 'ballad',
    notes: [
      { note: 'F#4', duration: 3.0 }, { note: 'A4', duration: 3.0 }, { note: 'G5', duration: 6.0 },
      { note: 'F#4', duration: 3.0 }, { note: 'A4', duration: 3.0 }, { note: 'E5', duration: 6.0 },
      { note: 'D4', duration: 3.0 }, { note: 'F#4', duration: 3.0 }, { note: 'C#5', duration: 6.0 },
      { note: 'B3', duration: 3.0 }, { note: 'D4', duration: 3.0 }, { note: 'F#4', duration: 3.0 }, { note: 'A4', duration: 3.0 },
      { note: 'G4', duration: 6.0 },
      { note: 'REST', duration: 1.0 }
    ],
    chords: [
      ['G2', 'B3', 'D4', 'F#4'],
      ['D2', 'F#3', 'A3', 'C#4'],
      ['G2', 'B3', 'D4', 'F#4'],
      ['D2', 'F#3', 'A3', 'C#4'],
      ['B1', 'D3', 'F#3', 'A3'],
      ['E2', 'G3', 'B3', 'D4']
    ],
    bassNotes: ['G1', 'D1', 'G1', 'D1', 'B1', 'E1']
  },
  goodluck: {
    title: 'Bright Morning Hope',
    bpm: 112,
    timeSignature: [4, 4],
    orchestration: 'Bright Folk Trio: Acoustic Bass, Fingerpicked Folk Piano & Light Tambourine',
    instruments: ['Bright Music Box', 'Grand Piano Chords', 'Acoustic Cello', 'Morning Chimes'],
    grooveStyle: 'folk',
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
    bassNotes: ['C2', 'G1', 'E2', 'B1', 'F2', 'C2', 'G1', 'D2', 'F2', 'C2', 'C2', 'G1']
  },
  thankyou: {
    title: 'Warm Sweet Gratitude',
    bpm: 84,
    timeSignature: [4, 4],
    orchestration: 'Acoustic Fingerstyle Trio: Resonant Cello, Nylon Guitar & Soft Flute',
    instruments: ['Nylon Fingerstyle Guitar', 'Music Box Celeste', 'Chamber Cello', 'Soft Flute'],
    grooveStyle: 'folk',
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
    timeSignature: [4, 4],
    orchestration: 'Ceremonial Chamber Trio: Double Bass, Grand Piano & Regal Brass',
    instruments: ['Regal Brass Fanfare', 'Grand Piano Chords', 'Bowed Double Bass', 'Orchestral Chimes'],
    grooveStyle: 'fanfare',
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
    timeSignature: [4, 4],
    orchestration: 'Indian Classical Trio: Plucked Sitar, Resonant Tanpura & Classical Tabla',
    instruments: ['Plucked Sitar with Meend', 'Harmonium & Chikari Strums', 'Resonant Tanpura Drone', 'Classical Tabla / Mridangam'],
    grooveStyle: 'indian',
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
    timeSignature: [4, 4],
    orchestration: 'Indian Classical Trio: Plucked Sitar, Resonant Tanpura & Golden Temple Chimes',
    instruments: ['Plucked Sitar with Meend', 'Harmonium & Chikari Strums', 'Resonant Tanpura Drone', 'Classical Tabla / Mridangam'],
    grooveStyle: 'indian',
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
    timeSignature: [4, 4],
    orchestration: 'Lofi Jazz Trio: Deep Sub-Bass, Vintage Rhodes Keys & Lofi Rimshot',
    instruments: ['Mellow Lofi Flute', 'Vintage Rhodes Electric Piano', 'Deep Upright Sub-Bass', 'Vinyl Rimshot & Hi-Hat'],
    grooveStyle: 'lofi',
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
    timeSignature: [4, 4],
    orchestration: 'Fingerstyle Folk Trio: Acoustic Folk Bass, Steel-String Guitar & Shaker',
    instruments: ['Acoustic Folk Guitar Lead', 'Fingerpicked Steel Guitar', 'Acoustic Upright Bass', 'Acoustic Shaker'],
    grooveStyle: 'folk',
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
    bassNotes: ['G1', 'D2', 'E1', 'B1', 'C2', 'G1', 'D2', 'A1']
  },
  piano: {
    title: 'Romantic Piano Romance',
    bpm: 68,
    timeSignature: [4, 4],
    orchestration: 'Romantic Chamber Trio: Bowed Cello, Concert Grand Piano & Violin Pad',
    instruments: ['Concert Grand Piano Lead', 'Grand Piano Arpeggios', 'Chamber Cello', 'Concert Hall Ambience'],
    grooveStyle: 'classical',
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
    timeSignature: [4, 4],
    orchestration: 'Serene Ambient Trio: Ocean Sub-Bass, Concert Harp & Ambient Celesta',
    instruments: ['Crystal Celesta', 'Concert Harp Wave Arpeggios', 'Deep Ocean Sub-Bass', 'Soft Foam Shaker'],
    grooveStyle: 'ocean',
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
    timeSignature: [4, 4],
    orchestration: 'Celebration Pop Trio: Driving Bass, Grand Piano & Tambourine Snare',
    instruments: ['Celebration Chimes', 'Grand Piano Chords', 'Driving Upright Bass', 'Tambourine Snare'],
    grooveStyle: 'festive',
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
    bassNotes: ['C2', 'G1', 'C2', 'E2', 'G1', 'D2', 'C2', 'G1']
  }
};

/**
 * MelodicSynthesizer
 * High-fidelity 3-Piece Live Band Performance Engine using Web Audio API.
 * Features:
 * - Dual Independent Timing Clocks: Lead Soloist sequence + Autonomous Measure/Beat Rhythm Section Clock
 * - Voice 1: Bassist / Low-End Groove Anchor (40 Hz - 180 Hz) panned dead center
 * - Voice 2: Accompaniment / Harmony Comping & Arpeggios (200 Hz - 1200 Hz) panned stage left (-0.28)
 * - Voice 3: Melodic Lead Soloist (350 Hz - 2500 Hz) panned stage right (+0.16)
 * - Voice 4: Acoustic Timekeeper / Shaker / Brushed Snare / Tabla (3 kHz - 12 kHz) panned left-center (-0.08)
 * - True Physical Modeling: Inharmonic metal tines, unison grand piano, rosin bow strings, meend sitar
 * - Reverb Convolver & Analog Master Dynamics Compressor
 */
export class MelodicSynthesizer {
  private ctx: AudioContext | null = null;
  private rootGain: GainNode | null = null;
  private isSynthesizing: boolean = false;

  // Spatial Stereo Bus Architecture
  private busInput: GainNode | null = null;
  private leadBus: GainNode | null = null;
  private compingBus: GainNode | null = null;
  private bassBus: GainNode | null = null;
  private percussionBus: GainNode | null = null;

  // Master Processing Chain
  private reverbNode: ConvolverNode | null = null;
  private wetGain: GainNode | null = null;
  private dryGain: GainNode | null = null;
  private compressorNode: DynamicsCompressorNode | null = null;
  private warmthFilter: BiquadFilterNode | null = null;

  // Cached Noise Buffer for Acoustic Brushes & Shakers
  private noiseBuffer: AudioBuffer | null = null;

  // Timing State: Dual Clock (Melody Clock + Rhythm Clock)
  private bpm: number = 100;
  private notes: SynthNote[] = [];
  private currentNoteIndex: number = 0;
  private nextNoteTime: number = 0;

  private nextBeatTime: number = 0;
  private bandStepIndex: number = 0;
  private bandMeasureIndex: number = 0;

  private timerId: any = null;

  private activeInstrument: SynthInstrument = 'celeste';
  private masterVolume: number = 0.55;
  private onNoteTriggerCallback?: (noteName: string, durationMs: number) => void;

  // Multi-Instrument Ensemble State
  private currentOccasion: string = 'birthday';
  private ensembleMode: boolean = true;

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

  constructor() {
    // Seamless mobile resume when returning from background or locked screen
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible' && this.ctx && this.isSynthesizing && this.ctx.state === 'suspended') {
          this.ctx.resume().catch(() => {});
        }
      });
    }
  }

  // Generate stereo acoustic concert hall impulse response with warm timber reflections
  private createImpulseResponse(ctx: AudioContext, duration = 2.0, decay = 2.2): AudioBuffer {
    const sampleRate = ctx.sampleRate;
    const length = Math.floor(sampleRate * duration);
    const impulse = ctx.createBuffer(2, length, sampleRate);
    const left = impulse.getChannelData(0);
    const right = impulse.getChannelData(1);

    const earlyDelays = [0.018, 0.032, 0.048, 0.065, 0.082];
    earlyDelays.forEach((delayTime, idx) => {
      const idxSample = Math.floor(delayTime * sampleRate);
      if (idxSample < length) {
        const amp = (0.35 / (idx + 1)) * (idx % 2 === 0 ? 1 : -1);
        left[idxSample] += amp;
        right[Math.min(length - 1, idxSample + 40)] += amp * 0.85;
      }
    });

    for (let i = 0; i < length; i++) {
      const t = i / length;
      const env = Math.exp(-t * decay);
      const damping = Math.max(0.05, 1 - t * 0.68);
      
      left[i] += (Math.random() * 2 - 1) * env * damping * 0.8;
      right[i] += (Math.random() * 2 - 1) * env * damping * 0.8;
    }

    return impulse;
  }

  // Pre-generate white noise buffer for crisp acoustic percussion
  private getNoiseBuffer(): AudioBuffer | null {
    if (!this.ctx) return null;
    if (!this.noiseBuffer) {
      const length = Math.floor(this.ctx.sampleRate * 2.0);
      this.noiseBuffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
      const data = this.noiseBuffer.getChannelData(0);
      for (let i = 0; i < length; i++) {
        data[i] = Math.random() * 2 - 1;
      }
    }
    return this.noiseBuffer;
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

      // Create Stereo Panner Nodes & Sub-Buses with mobile WebKit safety
      let canPan = false;
      try {
        canPan = typeof this.ctx.createStereoPanner === 'function';
      } catch {
        canPan = false;
      }

      // 1. Lead Soloist Bus (Stage Right-Center: +0.16)
      this.leadBus = this.ctx.createGain();
      this.leadBus.gain.setValueAtTime(0.88, this.ctx.currentTime);
      if (canPan) {
        try {
          const leadPanner = this.ctx.createStereoPanner();
          leadPanner.pan.setValueAtTime(0.16, this.ctx.currentTime);
          this.leadBus.connect(leadPanner);
          leadPanner.connect(this.busInput);
        } catch {
          this.leadBus.connect(this.busInput);
        }
      } else {
        this.leadBus.connect(this.busInput);
      }

      // 2. Harmony / Comping Bus (Stage Left: -0.28)
      this.compingBus = this.ctx.createGain();
      this.compingBus.gain.setValueAtTime(0.72, this.ctx.currentTime);
      if (canPan) {
        try {
          const compingPanner = this.ctx.createStereoPanner();
          compingPanner.pan.setValueAtTime(-0.28, this.ctx.currentTime);
          this.compingBus.connect(compingPanner);
          compingPanner.connect(this.busInput);
        } catch {
          this.compingBus.connect(this.busInput);
        }
      } else {
        this.compingBus.connect(this.busInput);
      }

      // 3. Bass Bus (Dead Center: 0.0 for Solid Low-End Foundation)
      this.bassBus = this.ctx.createGain();
      this.bassBus.gain.setValueAtTime(0.85, this.ctx.currentTime);
      if (canPan) {
        try {
          const bassPanner = this.ctx.createStereoPanner();
          bassPanner.pan.setValueAtTime(0.0, this.ctx.currentTime);
          this.bassBus.connect(bassPanner);
          bassPanner.connect(this.busInput);
        } catch {
          this.bassBus.connect(this.busInput);
        }
      } else {
        this.bassBus.connect(this.busInput);
      }

      // 4. Percussion / Timekeeper Bus (Stage Left-Center: -0.08)
      this.percussionBus = this.ctx.createGain();
      this.percussionBus.gain.setValueAtTime(0.58, this.ctx.currentTime);
      if (canPan) {
        try {
          const percPanner = this.ctx.createStereoPanner();
          percPanner.pan.setValueAtTime(-0.08, this.ctx.currentTime);
          this.percussionBus.connect(percPanner);
          percPanner.connect(this.busInput);
        } catch {
          this.percussionBus.connect(this.busInput);
        }
      } else {
        this.percussionBus.connect(this.busInput);
      }

      // Master Studio Dynamics Compressor
      this.compressorNode = this.ctx.createDynamicsCompressor();
      this.compressorNode.threshold.setValueAtTime(-18, this.ctx.currentTime);
      this.compressorNode.knee.setValueAtTime(20, this.ctx.currentTime);
      this.compressorNode.ratio.setValueAtTime(3.2, this.ctx.currentTime);
      this.compressorNode.attack.setValueAtTime(0.008, this.ctx.currentTime);
      this.compressorNode.release.setValueAtTime(0.22, this.ctx.currentTime);

      // Analog Console Warmth Filter (Rolls off harsh digital shrillness above 8.4 kHz)
      this.warmthFilter = this.ctx.createBiquadFilter();
      this.warmthFilter.type = 'lowpass';
      this.warmthFilter.frequency.setValueAtTime(8400, this.ctx.currentTime);
      this.warmthFilter.Q.setValueAtTime(0.7, this.ctx.currentTime);

      // Convolver Reverb with warm concert hall impulse
      try {
        this.reverbNode = this.ctx.createConvolver();
        this.reverbNode.buffer = this.createImpulseResponse(this.ctx, 2.0, 2.2);

        this.wetGain = this.ctx.createGain();
        this.wetGain.gain.setValueAtTime(0.26, this.ctx.currentTime);

        this.dryGain = this.ctx.createGain();
        this.dryGain.gain.setValueAtTime(0.84, this.ctx.currentTime);

        // Dry path
        this.busInput.connect(this.dryGain);
        this.dryGain.connect(this.compressorNode);

        // Wet reverb path
        this.busInput.connect(this.reverbNode);
        this.reverbNode.connect(this.wetGain);
        this.wetGain.connect(this.compressorNode);

        // Compressor -> Warmth Filter -> Root Volume -> Output
        this.compressorNode.connect(this.warmthFilter);
        this.warmthFilter.connect(this.rootGain);
      } catch {
        this.busInput.connect(this.rootGain);
      }
    }

    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  // Mobile Web Audio unlock helper (safely resumes context and warms up iOS hardware on touch)
  public unlockAudioOnMobile() {
    this.initContext();
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    try {
      if (this.ctx) {
        const silent = this.ctx.createBuffer(1, 1, 22050);
        const src = this.ctx.createBufferSource();
        src.buffer = silent;
        src.connect(this.ctx.destination);
        src.start(0);
      }
    } catch {}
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
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    this.stop(); // Clear any running schedulers

    this.currentOccasion = occasionId;
    const composition = MELODIES[occasionId] || MELODIES.birthday;
    this.bpm = composition.bpm;
    this.notes = composition.notes;
    this.activeInstrument = instrument;

    this.currentNoteIndex = 0;
    this.bandStepIndex = 0;
    this.bandMeasureIndex = 0;
    this.isSynthesizing = true;

    if (this.ctx) {
      const startTime = this.ctx.currentTime + 0.08;
      this.nextNoteTime = startTime;
      this.nextBeatTime = startTime;
      this.schedulerLoop();
    }
  }

  // Lookahead Web Audio scheduler running independent Melody and Rhythm Section clocks
  private schedulerLoop() {
    if (!this.isSynthesizing || !this.ctx) return;

    const scheduleAheadTime = 0.18; // Schedule 180ms ahead
    const lookaheadInterval = 30;   // Check every 30ms

    const composition = MELODIES[this.currentOccasion] || MELODIES.birthday;
    const beatDuration = 60.0 / this.bpm;
    const beatsPerMeasure = composition.timeSignature ? composition.timeSignature[0] : 4;
    // Each beat is divided into 2 steps (eighth-note resolution for comping, walking bass & shakers)
    const stepDuration = beatDuration * 0.5;
    const stepsPerMeasure = beatsPerMeasure * 2;

    // 1. Advance the Autonomous 3-Piece Rhythm Section Clock
    if (this.ensembleMode) {
      while (this.nextBeatTime < this.ctx.currentTime + scheduleAheadTime) {
        const stepInMeasure = this.bandStepIndex % stepsPerMeasure;
        const beatInMeasure = Math.floor(stepInMeasure / 2);
        const isOffbeat = stepInMeasure % 2 === 1;

        // Resolve active harmonic chord
        const chords = composition.chords;
        const currentChordIndex = this.bandMeasureIndex % (chords.length || 1);
        const activeChord = chords && chords.length > 0 ? chords[currentChordIndex] : ['C3', 'E3', 'G3'];

        // Trigger Voice 1: Bassist (Walking Bass / Cello / Sub Drone)
        this.triggerBandBass(this.nextBeatTime, composition, activeChord, beatInMeasure, isOffbeat, stepDuration);

        // Trigger Voice 2: Accompaniment (Comping Piano / Cascading Harp / Guitar Pluck)
        this.triggerBandAccompaniment(this.nextBeatTime, composition, activeChord, stepInMeasure, beatInMeasure, isOffbeat, stepDuration);

        // Trigger Voice 4: Timekeeper (Brushed Snare / Acoustic Shaker / Tabla Pulse)
        this.triggerBandPercussion(this.nextBeatTime, composition.grooveStyle, beatInMeasure, isOffbeat, stepDuration);

        // Advance rhythm clock
        this.nextBeatTime += stepDuration;
        this.bandStepIndex++;
        if (this.bandStepIndex % stepsPerMeasure === 0) {
          this.bandMeasureIndex++;
        }
      }
    }

    // 2. Advance the Melody Soloist Clock
    while (this.nextNoteTime < this.ctx.currentTime + scheduleAheadTime) {
      this.scheduleMelodyNote(this.nextNoteTime);
      this.advanceMelodyNote();
    }

    this.timerId = setTimeout(() => this.schedulerLoop(), lookaheadInterval);
  }

  private advanceMelodyNote() {
    if (this.notes.length === 0) return;

    const currentNote = this.notes[this.currentNoteIndex];
    const beatDuration = 60.0 / this.bpm;
    const durationSeconds = currentNote.duration * beatDuration;

    this.nextNoteTime += durationSeconds;
    this.currentNoteIndex = (this.currentNoteIndex + 1) % this.notes.length;
  }

  private scheduleMelodyNote(time: number) {
    if (!this.ctx || !this.rootGain || this.notes.length === 0) return;

    const currentNote = this.notes[this.currentNoteIndex];
    if (currentNote.note === 'REST' || currentNote.note === 'R') {
      return;
    }

    const freq = noteToFreq(currentNote.note);
    if (freq <= 0) return;

    const beatDuration = 60.0 / this.bpm;
    const durationSeconds = currentNote.duration * beatDuration;

    // Fire UI visualization callback
    if (this.onNoteTriggerCallback) {
      setTimeout(() => {
        if (this.isSynthesizing) {
          this.onNoteTriggerCallback?.(currentNote.note, durationSeconds * 1000);
        }
      }, Math.max(0, (time - this.ctx!.currentTime) * 1000));
    }

    // Trigger Voice 3: Primary Melodic Soloist
    this.triggerLeadInstrument(freq, time, durationSeconds);
  }

  // ====================================================================
  // VOICE 1: BASSIST ENGINE (Low-End Groove Anchor: 40 Hz - 180 Hz)
  // ====================================================================
  private triggerBandBass(
    time: number,
    composition: MelodyTrack,
    activeChord: string[],
    beatInMeasure: number,
    isOffbeat: boolean,
    stepDuration: number
  ) {
    if (!this.ctx) return;
    const target = this.bassBus || this.busInput || this.rootGain!;
    const style = composition.grooveStyle;

    // Determine bass note timing and pitch based on musical genre
    let shouldPlay = false;
    let bassNoteStr = '';
    let noteDuration = stepDuration * 2; // default quarter note

    switch (style) {
      case 'swing': {
        // Jazz 4-to-the-bar walking bassline on every quarter beat (steps 0, 2, 4, 6)
        if (!isOffbeat) {
          shouldPlay = true;
          const bassList = composition.bassNotes;
          if (bassList && bassList.length > 0) {
            bassNoteStr = bassList[(this.bandStepIndex / 2) % bassList.length];
          } else {
            // Intelligent chromatic jazz walking note generation
            const rootFreqStr = activeChord[0] || 'F2';
            bassNoteStr = beatInMeasure === 0 ? rootFreqStr : (beatInMeasure === 2 ? 'C3' : 'A2');
          }
        }
        break;
      }

      case 'classical': {
        // Baroque / Classical Cello: Plays on beats 1 and 3 (half-measure anchors)
        if (beatInMeasure === 0 && !isOffbeat) {
          shouldPlay = true;
          const bassList = composition.bassNotes;
          bassNoteStr = bassList ? bassList[this.bandMeasureIndex % bassList.length] : activeChord[0];
          noteDuration = stepDuration * 3.8;
        } else if (beatInMeasure === 2 && !isOffbeat && composition.timeSignature?.[0] === 4) {
          shouldPlay = true;
          bassNoteStr = activeChord[Math.min(1, activeChord.length - 1)];
          noteDuration = stepDuration * 1.8;
        }
        break;
      }

      case 'ballad': {
        // In 3/4 waltz (Gymnopédie): Deep root on beat 1
        if (composition.timeSignature?.[0] === 3) {
          if (beatInMeasure === 0 && !isOffbeat) {
            shouldPlay = true;
            const bassList = composition.bassNotes;
            bassNoteStr = bassList ? bassList[this.bandMeasureIndex % bassList.length] : activeChord[0];
            noteDuration = stepDuration * 5.5; // Rings out through whole waltz bar
          }
        } else {
          // 4/4 Ballad: Root on 1, gentle fifth on 3
          if (beatInMeasure === 0 && !isOffbeat) {
            shouldPlay = true;
            const bassList = composition.bassNotes;
            bassNoteStr = bassList ? bassList[this.bandMeasureIndex % bassList.length] : activeChord[0];
            noteDuration = stepDuration * 3.5;
          } else if (beatInMeasure === 2 && !isOffbeat) {
            shouldPlay = true;
            bassNoteStr = activeChord[1] || activeChord[0];
            noteDuration = stepDuration * 1.8;
          }
        }
        break;
      }

      case 'folk': {
        // Bouncy alternating root-fifth acoustic folk bass (Beat 1: Root, Beat 3: Fifth)
        if (!isOffbeat) {
          if (beatInMeasure === 0) {
            shouldPlay = true;
            const bassList = composition.bassNotes;
            bassNoteStr = bassList ? bassList[(this.bandMeasureIndex * 2) % bassList.length] : activeChord[0];
          } else if (beatInMeasure === 2) {
            shouldPlay = true;
            const bassList = composition.bassNotes;
            bassNoteStr = bassList ? bassList[(this.bandMeasureIndex * 2 + 1) % bassList.length] : (activeChord[1] || activeChord[0]);
          }
        }
        break;
      }

      case 'gothic': {
        // Sinister chromatic contrabass ostinato on beats 1 and 3
        if (!isOffbeat && (beatInMeasure === 0 || beatInMeasure === 2)) {
          shouldPlay = true;
          const bassList = composition.bassNotes;
          bassNoteStr = bassList ? bassList[Math.floor(this.bandStepIndex / 2) % bassList.length] : activeChord[0];
          noteDuration = stepDuration * 1.6;
        }
        break;
      }

      case 'indian': {
        // Resonant Tanpura drone on beat 1 + Bayan bass thump
        if (beatInMeasure === 0 && !isOffbeat) {
          shouldPlay = true;
          bassNoteStr = activeChord[0] || 'C2';
          noteDuration = stepDuration * 7.5; // Long sustaining drone
        }
        break;
      }

      case 'fanfare':
      case 'festive': {
        // Driving octave bass pulse on beats 1, 2, 3, 4
        if (!isOffbeat) {
          shouldPlay = true;
          const bassList = composition.bassNotes;
          bassNoteStr = bassList ? bassList[(this.bandMeasureIndex + beatInMeasure) % bassList.length] : activeChord[0];
        }
        break;
      }

      case 'lofi': {
        // Deep warm sub-bass on beat 1 and syncopated beat 3.5
        if (beatInMeasure === 0 && !isOffbeat) {
          shouldPlay = true;
          const bassList = composition.bassNotes;
          bassNoteStr = bassList ? bassList[this.bandMeasureIndex % bassList.length] : activeChord[0];
          noteDuration = stepDuration * 3.0;
        } else if (beatInMeasure === 2 && isOffbeat) {
          shouldPlay = true;
          bassNoteStr = activeChord[1] || activeChord[0];
          noteDuration = stepDuration * 1.5;
        }
        break;
      }

      case 'ocean': {
        if (beatInMeasure === 0 && !isOffbeat) {
          shouldPlay = true;
          bassNoteStr = activeChord[0] || 'C2';
          noteDuration = stepDuration * 7.5;
        }
        break;
      }
    }

    if (!shouldPlay || !bassNoteStr) return;

    let bFreq = noteToFreq(bassNoteStr);
    if (bFreq <= 0) return;
    // Keep bass firmly in 40 Hz - 140 Hz range
    while (bFreq > 140) bFreq *= 0.5;
    while (bFreq < 38) bFreq *= 2.0;

    // Synthesize the appropriate acoustic bass instrument
    if (style === 'classical' || style === 'ballad') {
      // Resonant Bowed Chamber Cello (Sawtooth + Wood Formant + Vibrato)
      const osc = this.ctx.createOscillator();
      const sub = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const woodFilter = this.ctx.createBiquadFilter();

      const vibrato = this.ctx.createOscillator();
      const vibGain = this.ctx.createGain();
      vibrato.frequency.setValueAtTime(4.8, time);
      vibGain.gain.setValueAtTime(bFreq * 0.012, time);
      vibrato.connect(vibGain);
      vibGain.connect(osc.frequency);

      osc.type = 'sawtooth';
      sub.type = 'triangle';
      osc.frequency.setValueAtTime(bFreq, time);
      sub.frequency.setValueAtTime(bFreq * 0.5, time);

      woodFilter.type = 'lowpass';
      woodFilter.frequency.setValueAtTime(380, time);
      woodFilter.Q.setValueAtTime(1.8, time);

      gain.gain.setValueAtTime(0, time);
      gain.gain.linearRampToValueAtTime(0.24, time + 0.055); // Tactile bow stroke draw
      gain.gain.exponentialRampToValueAtTime(0.0005, time + noteDuration);

      osc.connect(woodFilter);
      sub.connect(woodFilter);
      woodFilter.connect(gain);
      gain.connect(target);

      vibrato.start(time);
      osc.start(time);
      sub.start(time);
      vibrato.stop(time + noteDuration + 0.05);
      osc.stop(time + noteDuration + 0.05);
      sub.stop(time + noteDuration + 0.05);

    } else if (style === 'indian') {
      // Resonant Tanpura Drone (Sa-Pa, C2 & G2 continuous harmonic resonance)
      [bFreq, bFreq * 1.4983].forEach((droneF, idx) => {
        const dOsc = this.ctx!.createOscillator();
        const dGain = this.ctx!.createGain();
        const dFilter = this.ctx!.createBiquadFilter();

        dOsc.type = 'triangle';
        dOsc.frequency.setValueAtTime(droneF, time + idx * 0.04);

        dFilter.type = 'bandpass';
        dFilter.frequency.setValueAtTime(droneF * 2, time);
        dFilter.Q.setValueAtTime(2.2, time);

        dGain.gain.setValueAtTime(0, time + idx * 0.04);
        dGain.gain.linearRampToValueAtTime(0.18, time + idx * 0.04 + 0.15);
        dGain.gain.exponentialRampToValueAtTime(0.0005, time + noteDuration);

        dOsc.connect(dFilter);
        dFilter.connect(dGain);
        dGain.connect(target);

        dOsc.start(time + idx * 0.04);
        dOsc.stop(time + noteDuration + 0.1);
      });

    } else {
      // Upright Acoustic Double Bass (Pizzicato: Tactile finger pluck transient + body cavity resonance)
      const osc = this.ctx.createOscillator();
      const sub = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const bodyFilter = this.ctx.createBiquadFilter();

      osc.type = 'triangle';
      sub.type = 'sine';
      // Acoustic string pluck pitch dip (starts 4% sharp and settles in 20ms)
      osc.frequency.setValueAtTime(bFreq * 1.04, time);
      osc.frequency.exponentialRampToValueAtTime(bFreq, time + 0.025);
      sub.frequency.setValueAtTime(bFreq * 0.5, time);

      bodyFilter.type = 'lowpass';
      bodyFilter.frequency.setValueAtTime(140, time);
      bodyFilter.Q.setValueAtTime(2.0, time);

      gain.gain.setValueAtTime(0, time);
      gain.gain.linearRampToValueAtTime(0.32, time + 0.008); // Tactile finger slap
      gain.gain.exponentialRampToValueAtTime(0.0008, time + noteDuration * 0.95);

      osc.connect(bodyFilter);
      sub.connect(bodyFilter);
      bodyFilter.connect(gain);
      gain.connect(target);

      osc.start(time);
      sub.start(time);
      osc.stop(time + noteDuration);
      sub.stop(time + noteDuration);
    }
  }

  // ====================================================================
  // VOICE 2: ACCOMPANIMENT ENGINE (Comping / Arpeggios: 200 Hz - 1200 Hz)
  // ====================================================================
  private triggerBandAccompaniment(
    time: number,
    composition: MelodyTrack,
    activeChord: string[],
    stepInMeasure: number,
    beatInMeasure: number,
    isOffbeat: boolean,
    stepDuration: number
  ) {
    if (!this.ctx) return;
    const target = this.compingBus || this.busInput || this.rootGain!;
    const style = composition.grooveStyle;

    // Convert chord note strings to frequencies
    const chordFreqs = activeChord.map(n => noteToFreq(n)).filter(f => f > 0);
    if (chordFreqs.length === 0) return;

    switch (style) {
      case 'swing': {
        // Jazz Piano Off-Beat Comping (Syncopated stabs on off-beats)
        // Measure pattern A: hits on step 1 ("and" of 1) and step 4 (beat 3)
        // Measure pattern B: hits on step 2 (beat 2) and step 7 ("and" of 4)
        const isPatternA = (this.bandMeasureIndex % 2 === 0);
        const shouldHit = isPatternA
          ? (stepInMeasure === 1 || stepInMeasure === 4)
          : (stepInMeasure === 2 || stepInMeasure === 7);

        if (shouldHit) {
          chordFreqs.forEach((cFreq, idx) => {
            const stagger = idx * 0.012; // 12ms human roll
            const hitTime = time + stagger;

            const oscA = this.ctx!.createOscillator();
            const oscB = this.ctx!.createOscillator();
            const gain = this.ctx!.createGain();
            const hammerFilter = this.ctx!.createBiquadFilter();

            oscA.type = 'triangle';
            oscB.type = 'sine';
            oscA.frequency.setValueAtTime(cFreq * 1.001, hitTime);
            oscB.frequency.setValueAtTime(cFreq * 0.999, hitTime);

            hammerFilter.type = 'lowpass';
            hammerFilter.frequency.setValueAtTime(2200, hitTime);
            hammerFilter.frequency.exponentialRampToValueAtTime(700, hitTime + 0.25);

            gain.gain.setValueAtTime(0, hitTime);
            gain.gain.linearRampToValueAtTime(0.12 / Math.sqrt(chordFreqs.length), hitTime + 0.005);
            gain.gain.exponentialRampToValueAtTime(0.0005, hitTime + stepDuration * 2.2);

            oscA.connect(hammerFilter);
            oscB.connect(hammerFilter);
            hammerFilter.connect(gain);
            gain.connect(target);

            oscA.start(hitTime);
            oscB.start(hitTime);
            oscA.stop(hitTime + stepDuration * 2.3);
            oscB.stop(hitTime + stepDuration * 2.3);
          });
        }
        break;
      }

      case 'classical':
      case 'ocean': {
        // Cascading Concert Harp & Grand Piano Rolling Arpeggios across the measure
        const noteIdx = stepInMeasure % chordFreqs.length;
        const hFreq = chordFreqs[noteIdx];

        const harpOsc = this.ctx.createOscillator();
        const harpGain = this.ctx.createGain();
        const harpFilter = this.ctx.createBiquadFilter();

        harpOsc.type = 'triangle';
        harpOsc.frequency.setValueAtTime(hFreq, time);

        harpFilter.type = 'bandpass';
        harpFilter.frequency.setValueAtTime(Math.min(2800, hFreq * 1.8), time);
        harpFilter.Q.setValueAtTime(1.6, time);

        harpGain.gain.setValueAtTime(0, time);
        harpGain.gain.linearRampToValueAtTime(0.14, time + 0.004);
        harpGain.gain.exponentialRampToValueAtTime(0.0006, time + stepDuration * 3.2);

        harpOsc.connect(harpFilter);
        harpFilter.connect(harpGain);
        harpGain.connect(target);

        harpOsc.start(time);
        harpOsc.stop(time + stepDuration * 3.3);
        break;
      }

      case 'ballad': {
        // In 3/4 waltz (Gymnopédie): Soft felt piano triads on beats 2 and 3 (steps 2 and 4)
        if (composition.timeSignature?.[0] === 3) {
          if (!isOffbeat && (beatInMeasure === 1 || beatInMeasure === 2)) {
            chordFreqs.forEach((cFreq, idx) => {
              const stagger = idx * 0.015;
              const hitTime = time + stagger;

              const osc = this.ctx!.createOscillator();
              const gain = this.ctx!.createGain();
              const feltFilter = this.ctx!.createBiquadFilter();

              osc.type = 'sine';
              osc.frequency.setValueAtTime(cFreq, hitTime);

              feltFilter.type = 'lowpass';
              feltFilter.frequency.setValueAtTime(1200, hitTime);

              gain.gain.setValueAtTime(0, hitTime);
              gain.gain.linearRampToValueAtTime(0.11 / Math.sqrt(chordFreqs.length), hitTime + 0.015);
              gain.gain.exponentialRampToValueAtTime(0.0005, hitTime + stepDuration * 2.8);

              osc.connect(feltFilter);
              feltFilter.connect(gain);
              gain.connect(target);

              osc.start(hitTime);
              osc.stop(hitTime + stepDuration * 2.9);
            });
          }
        } else {
          // 4/4 Ballad: Gentle piano arpeggios on steps 0, 2, 4, 6
          if (!isOffbeat) {
            const cFreq = chordFreqs[beatInMeasure % chordFreqs.length];
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(cFreq, time);

            gain.gain.setValueAtTime(0, time);
            gain.gain.linearRampToValueAtTime(0.13, time + 0.01);
            gain.gain.exponentialRampToValueAtTime(0.0006, time + stepDuration * 3.0);

            osc.connect(gain);
            gain.connect(target);
            osc.start(time);
            osc.stop(time + stepDuration * 3.1);
          }
        }
        break;
      }

      case 'folk': {
        // Fingerstyle Nylon Guitar (Alternating thumb and high string plucks)
        const noteIdx = (stepInMeasure * 2 + 1) % chordFreqs.length;
        const gFreq = chordFreqs[noteIdx];

        const guitarOsc = this.ctx.createOscillator();
        const guitarGain = this.ctx.createGain();
        const soundholeFilter = this.ctx.createBiquadFilter();

        guitarOsc.type = 'triangle';
        guitarOsc.frequency.setValueAtTime(gFreq, time);

        soundholeFilter.type = 'bandpass';
        soundholeFilter.frequency.setValueAtTime(920, time);
        soundholeFilter.Q.setValueAtTime(1.8, time);

        guitarGain.gain.setValueAtTime(0, time);
        guitarGain.gain.linearRampToValueAtTime(0.15, time + 0.006);
        guitarGain.gain.exponentialRampToValueAtTime(0.0008, time + stepDuration * 2.2);

        guitarOsc.connect(soundholeFilter);
        soundholeFilter.connect(guitarGain);
        guitarGain.connect(target);

        guitarOsc.start(time);
        guitarOsc.stop(time + stepDuration * 2.3);
        break;
      }

      case 'gothic': {
        // Spooky Harpsichord Arpeggio (Sharp mechanical plectrum plucks)
        const hFreq = chordFreqs[stepInMeasure % chordFreqs.length];
        const hOsc = this.ctx.createOscillator();
        const hGain = this.ctx.createGain();
        const hFilter = this.ctx.createBiquadFilter();

        hOsc.type = 'sawtooth';
        hOsc.frequency.setValueAtTime(hFreq, time);

        hFilter.type = 'bandpass';
        hFilter.frequency.setValueAtTime(2400, time);
        hFilter.Q.setValueAtTime(2.6, time);

        hGain.gain.setValueAtTime(0, time);
        hGain.gain.linearRampToValueAtTime(0.12, time + 0.003);
        hGain.gain.exponentialRampToValueAtTime(0.0005, time + stepDuration * 1.5);

        hOsc.connect(hFilter);
        hFilter.connect(hGain);
        hGain.connect(target);

        hOsc.start(time);
        hOsc.stop(time + stepDuration * 1.6);
        break;
      }

      case 'indian': {
        // Plucked Sitar Chikari Strum & Harmonium Pad
        // Chikari high rhythm strum on steps 2, 4, 6
        if (stepInMeasure === 2 || stepInMeasure === 4 || stepInMeasure === 6) {
          const chikariOsc = this.ctx.createOscillator();
          const chikariGain = this.ctx.createGain();
          const jawariFilter = this.ctx.createBiquadFilter();

          chikariOsc.type = 'triangle';
          chikariOsc.frequency.setValueAtTime(chordFreqs[0] * 2, time);

          jawariFilter.type = 'bandpass';
          jawariFilter.frequency.setValueAtTime(1800, time);
          jawariFilter.Q.setValueAtTime(3.8, time);

          chikariGain.gain.setValueAtTime(0, time);
          chikariGain.gain.linearRampToValueAtTime(0.15, time + 0.004);
          chikariGain.gain.exponentialRampToValueAtTime(0.0008, time + stepDuration * 1.8);

          chikariOsc.connect(jawariFilter);
          jawariFilter.connect(chikariGain);
          chikariGain.connect(target);

          chikariOsc.start(time);
          chikariOsc.stop(time + stepDuration * 1.9);
        }

        // Warm harmonium drone chord on measure downbeat
        if (stepInMeasure === 0) {
          chordFreqs.slice(0, 3).forEach((cFreq, idx) => {
            const hOsc = this.ctx!.createOscillator();
            const hGain = this.ctx!.createGain();
            const hFilter = this.ctx!.createBiquadFilter();

            hOsc.type = 'sawtooth';
            hOsc.frequency.setValueAtTime(cFreq, time + idx * 0.02);

            hFilter.type = 'lowpass';
            hFilter.frequency.setValueAtTime(1100, time);

            hGain.gain.setValueAtTime(0, time + idx * 0.02);
            hGain.gain.linearRampToValueAtTime(0.09, time + idx * 0.02 + 0.08);
            hGain.gain.exponentialRampToValueAtTime(0.0006, time + stepDuration * 7.0);

            hOsc.connect(hFilter);
            hFilter.connect(hGain);
            hGain.connect(target);

            hOsc.start(time + idx * 0.02);
            hOsc.stop(time + stepDuration * 7.1);
          });
        }
        break;
      }

      case 'lofi': {
        // Vintage Rhodes Electric Piano with Gentle Tremolo
        if (stepInMeasure === 0 || stepInMeasure === 5) {
          chordFreqs.forEach((cFreq, idx) => {
            const hitTime = time + idx * 0.015;
            const rOsc = this.ctx!.createOscillator();
            const rGain = this.ctx!.createGain();
            const tremolo = this.ctx!.createOscillator();
            const tremoloGain = this.ctx!.createGain();

            tremolo.frequency.setValueAtTime(4.2, hitTime);
            tremoloGain.gain.setValueAtTime(0.03, hitTime);
            tremolo.connect(tremoloGain.gain);

            rOsc.type = 'sine';
            rOsc.frequency.setValueAtTime(cFreq, hitTime);

            rGain.gain.setValueAtTime(0, hitTime);
            rGain.gain.linearRampToValueAtTime(0.12 / Math.sqrt(chordFreqs.length), hitTime + 0.01);
            rGain.gain.exponentialRampToValueAtTime(0.0006, hitTime + stepDuration * 3.5);

            rOsc.connect(rGain);
            rGain.connect(target);

            tremolo.start(hitTime);
            rOsc.start(hitTime);
            tremolo.stop(hitTime + stepDuration * 3.6);
            rOsc.stop(hitTime + stepDuration * 3.6);
          });
        }
        break;
      }

      case 'fanfare':
      case 'festive': {
        // Grand Piano Staccato Chords on beats 1, 2, 3, 4
        if (!isOffbeat) {
          chordFreqs.forEach((cFreq, idx) => {
            const hitTime = time + idx * 0.008;
            const pOsc = this.ctx!.createOscillator();
            const pGain = this.ctx!.createGain();

            pOsc.type = 'triangle';
            pOsc.frequency.setValueAtTime(cFreq, hitTime);

            pGain.gain.setValueAtTime(0, hitTime);
            pGain.gain.linearRampToValueAtTime(0.14 / Math.sqrt(chordFreqs.length), hitTime + 0.005);
            pGain.gain.exponentialRampToValueAtTime(0.0008, hitTime + stepDuration * 1.6);

            pOsc.connect(pGain);
            pGain.connect(target);

            pOsc.start(hitTime);
            pOsc.stop(hitTime + stepDuration * 1.7);
          });
        }
        break;
      }
    }
  }

  // ====================================================================
  // VOICE 4: ACOUSTIC TIMEKEEPER (Brushed Snare / Shaker / Tabla)
  // ====================================================================
  private triggerBandPercussion(
    time: number,
    style: GrooveStyle,
    beatInMeasure: number,
    isOffbeat: boolean,
    stepDuration: number
  ) {
    if (!this.ctx) return;
    const target = this.percussionBus || this.busInput || this.rootGain!;
    const noiseBuf = this.getNoiseBuffer();

    switch (style) {
      case 'swing': {
        // Brushed Jazz Snare Backbeat on beats 2 and 4 (beats 1 & 3 in 0-indexed)
        if (!isOffbeat && (beatInMeasure === 1 || beatInMeasure === 3) && noiseBuf) {
          const noiseSrc = this.ctx.createBufferSource();
          const filter = this.ctx.createBiquadFilter();
          const gain = this.ctx.createGain();

          noiseSrc.buffer = noiseBuf;

          // Bandpass brush character (2600 Hz)
          filter.type = 'bandpass';
          filter.frequency.setValueAtTime(2600, time);
          filter.Q.setValueAtTime(1.4, time);

          // Soft tactile brush sweep envelope
          gain.gain.setValueAtTime(0, time);
          gain.gain.linearRampToValueAtTime(0.16, time + 0.015);
          gain.gain.exponentialRampToValueAtTime(0.001, time + 0.095);

          noiseSrc.connect(filter);
          filter.connect(gain);
          gain.connect(target);

          noiseSrc.start(time, Math.random() * 1.2, 0.1);
        }

        // Sleigh bell sparkle for Christmas
        if (this.currentOccasion === 'christmas' && !isOffbeat) {
          [2800, 3600, 4400].forEach((bFreq) => {
            const bOsc = this.ctx!.createOscillator();
            const bGain = this.ctx!.createGain();
            bOsc.type = 'sine';
            bOsc.frequency.setValueAtTime(bFreq, time);

            bGain.gain.setValueAtTime(0, time);
            bGain.gain.linearRampToValueAtTime(0.04, time + 0.002);
            bGain.gain.exponentialRampToValueAtTime(0.0005, time + 0.06);

            bOsc.connect(bGain);
            bGain.connect(target);
            bOsc.start(time);
            bOsc.stop(time + 0.065);
          });
        }
        break;
      }

      case 'folk':
      case 'ballad': {
        // Acoustic Wood Shaker / Cabasa on every 8th note step
        if (noiseBuf) {
          const noiseSrc = this.ctx.createBufferSource();
          const filter = this.ctx.createBiquadFilter();
          const gain = this.ctx.createGain();

          noiseSrc.buffer = noiseBuf;

          filter.type = 'highpass';
          filter.frequency.setValueAtTime(5400, time);

          const vel = isOffbeat ? 0.06 : 0.09;
          gain.gain.setValueAtTime(0, time);
          gain.gain.linearRampToValueAtTime(vel, time + 0.004);
          gain.gain.exponentialRampToValueAtTime(0.0008, time + 0.038);

          noiseSrc.connect(filter);
          filter.connect(gain);
          gain.connect(target);

          noiseSrc.start(time, Math.random() * 1.2, 0.04);
        }
        break;
      }

      case 'indian': {
        // Classical Indian Tabla (Dayan high rim ping + Bayan low clay pitch drop)
        // Dayan ping on beats 1 and 3
        if (!isOffbeat && (beatInMeasure === 1 || beatInMeasure === 3)) {
          const dayanOsc = this.ctx.createOscillator();
          const dayanGain = this.ctx.createGain();

          dayanOsc.type = 'sine';
          dayanOsc.frequency.setValueAtTime(587.33, time); // D5 tabla Dayan tuning

          dayanGain.gain.setValueAtTime(0, time);
          dayanGain.gain.linearRampToValueAtTime(0.18, time + 0.003);
          dayanGain.gain.exponentialRampToValueAtTime(0.001, time + 0.08);

          dayanOsc.connect(dayanGain);
          dayanGain.connect(target);
          dayanOsc.start(time);
          dayanOsc.stop(time + 0.085);
        }

        // Bayan resonant clay bass pitch sweep on beat 0
        if (!isOffbeat && beatInMeasure === 0) {
          const bayanOsc = this.ctx.createOscillator();
          const bayanGain = this.ctx.createGain();

          bayanOsc.type = 'sine';
          // Characteristic Bayan pitch modulation: drops from 95 Hz down to 62 Hz
          bayanOsc.frequency.setValueAtTime(95, time);
          bayanOsc.frequency.exponentialRampToValueAtTime(62, time + 0.12);

          bayanGain.gain.setValueAtTime(0, time);
          bayanGain.gain.linearRampToValueAtTime(0.24, time + 0.008);
          bayanGain.gain.exponentialRampToValueAtTime(0.001, time + 0.22);

          bayanOsc.connect(bayanGain);
          bayanGain.connect(target);
          bayanOsc.start(time);
          bayanOsc.stop(time + 0.23);
        }
        break;
      }

      case 'gothic': {
        // Muted Clockwork Woodblock / Bone Click
        if (!isOffbeat && (beatInMeasure === 1 || beatInMeasure === 3)) {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          const filter = this.ctx.createBiquadFilter();

          osc.type = 'triangle';
          osc.frequency.setValueAtTime(1400, time);
          osc.frequency.exponentialRampToValueAtTime(800, time + 0.02);

          filter.type = 'bandpass';
          filter.frequency.setValueAtTime(1200, time);
          filter.Q.setValueAtTime(3.0, time);

          gain.gain.setValueAtTime(0, time);
          gain.gain.linearRampToValueAtTime(0.18, time + 0.002);
          gain.gain.exponentialRampToValueAtTime(0.001, time + 0.035);

          osc.connect(filter);
          filter.connect(gain);
          gain.connect(target);

          osc.start(time);
          osc.stop(time + 0.04);
        }
        break;
      }

      case 'lofi': {
        // Mellow Vinyl Rimshot on beat 3
        if (!isOffbeat && beatInMeasure === 2 && noiseBuf) {
          const noiseSrc = this.ctx.createBufferSource();
          const filter = this.ctx.createBiquadFilter();
          const gain = this.ctx.createGain();

          noiseSrc.buffer = noiseBuf;

          filter.type = 'bandpass';
          filter.frequency.setValueAtTime(1800, time);
          filter.Q.setValueAtTime(2.2, time);

          gain.gain.setValueAtTime(0, time);
          gain.gain.linearRampToValueAtTime(0.14, time + 0.003);
          gain.gain.exponentialRampToValueAtTime(0.001, time + 0.05);

          noiseSrc.connect(filter);
          filter.connect(gain);
          gain.connect(target);

          noiseSrc.start(time, Math.random() * 1.2, 0.055);
        }
        break;
      }

      case 'fanfare':
      case 'festive': {
        // Orchestral Snare & Timpani Pulse
        if (!isOffbeat && (beatInMeasure === 1 || beatInMeasure === 3) && noiseBuf) {
          const noiseSrc = this.ctx.createBufferSource();
          const filter = this.ctx.createBiquadFilter();
          const gain = this.ctx.createGain();

          noiseSrc.buffer = noiseBuf;

          filter.type = 'highpass';
          filter.frequency.setValueAtTime(3200, time);

          gain.gain.setValueAtTime(0, time);
          gain.gain.linearRampToValueAtTime(0.15, time + 0.004);
          gain.gain.exponentialRampToValueAtTime(0.001, time + 0.06);

          noiseSrc.connect(filter);
          filter.connect(gain);
          gain.connect(target);

          noiseSrc.start(time, Math.random() * 1.2, 0.065);
        }
        break;
      }

      case 'classical': {
        // Resonant Chamber Bell / Subtle Triangle on Measure Downbeat
        if (!isOffbeat && beatInMeasure === 0) {
          const tOsc = this.ctx.createOscillator();
          const tGain = this.ctx.createGain();

          tOsc.type = 'sine';
          tOsc.frequency.setValueAtTime(3520, time); // High A7 triangle chime

          tGain.gain.setValueAtTime(0, time);
          tGain.gain.linearRampToValueAtTime(0.05, time + 0.002);
          tGain.gain.exponentialRampToValueAtTime(0.0005, time + 0.18);

          tOsc.connect(tGain);
          tGain.connect(target);
          tOsc.start(time);
          tOsc.stop(time + 0.19);
        }
        break;
      }
    }
  }

  // ====================================================================
  // VOICE 3: MELODIC LEAD SOLOIST (Singing Phrasing: 350 Hz - 2500 Hz)
  // ====================================================================
  private triggerLeadInstrument(freq: number, startTime: number, duration: number) {
    if (!this.ctx) return;
    const target = this.leadBus || this.busInput || this.rootGain!;

    // In ensemble mode with specific traditional occasions, enhance lead with native acoustic modeling
    const occ = (this.currentOccasion || '').toLowerCase();
    if (this.ensembleMode && (occ.includes('diwali') || occ.includes('deepawali'))) {
      // Indian Classical Sitar Solo with Meend Pitch-Bend and Jawari Buzz
      const sitarOsc = this.ctx.createOscillator();
      const sitarGain = this.ctx.createGain();
      const jawariFilter = this.ctx.createBiquadFilter();

      sitarOsc.type = 'triangle';
      // Meend ornament: glide up from 25 cents flat to pitch
      sitarOsc.frequency.setValueAtTime(freq * 0.985, startTime);
      sitarOsc.frequency.exponentialRampToValueAtTime(freq, startTime + 0.065);

      jawariFilter.type = 'bandpass';
      jawariFilter.frequency.setValueAtTime(freq * 2.14, startTime);
      jawariFilter.Q.setValueAtTime(3.2, startTime);

      sitarGain.gain.setValueAtTime(0, startTime);
      sitarGain.gain.linearRampToValueAtTime(0.38, startTime + 0.006);
      sitarGain.gain.exponentialRampToValueAtTime(0.001, startTime + duration * 1.3);

      sitarOsc.connect(jawariFilter);
      jawariFilter.connect(sitarGain);
      sitarGain.connect(target);

      sitarOsc.start(startTime);
      sitarOsc.stop(startTime + duration * 1.4);
      return;
    }

    if (this.ensembleMode && (occ.includes('congratulations') || occ.includes('graduation'))) {
      // Triumphant Orchestral Brass Fanfare Solo
      const brassOsc = this.ctx.createOscillator();
      const subOsc = this.ctx.createOscillator();
      const brassGain = this.ctx.createGain();
      const brassFilter = this.ctx.createBiquadFilter();

      brassOsc.type = 'sawtooth';
      subOsc.type = 'sawtooth';
      brassOsc.frequency.setValueAtTime(freq, startTime);
      subOsc.frequency.setValueAtTime(freq * 1.003, startTime); // Chorusing brass unison

      brassFilter.type = 'lowpass';
      brassFilter.frequency.setValueAtTime(800, startTime);
      brassFilter.frequency.exponentialRampToValueAtTime(2600, startTime + 0.04);
      brassFilter.frequency.exponentialRampToValueAtTime(1400, startTime + duration);

      brassGain.gain.setValueAtTime(0, startTime);
      brassGain.gain.linearRampToValueAtTime(0.36, startTime + 0.025);
      brassGain.gain.exponentialRampToValueAtTime(0.001, startTime + duration * 1.1);

      brassOsc.connect(brassFilter);
      subOsc.connect(brassFilter);
      brassFilter.connect(brassGain);
      brassGain.connect(target);

      brassOsc.start(startTime);
      subOsc.start(startTime);
      brassOsc.stop(startTime + duration * 1.15);
      subOsc.stop(startTime + duration * 1.15);
      return;
    }

    switch (this.activeInstrument) {
      case 'celeste': {
        // Physical Metal Tine / Music Box
        // Inharmonic partials: f * 1.0, f * 2.756, f * 5.404, f * 8.93 (strike transient)
        const partials = [
          { mult: 1.0, gain: 0.65, decay: duration * 2.2, type: 'sine' as OscillatorType },
          { mult: 2.756, gain: 0.25, decay: duration * 1.2, type: 'sine' as OscillatorType },
          { mult: 5.404, gain: 0.12, decay: duration * 0.6, type: 'sine' as OscillatorType },
          { mult: 8.93, gain: 0.16, decay: 0.035, type: 'triangle' as OscillatorType } // Strike transient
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
        osc2.frequency.setValueAtTime(freq * 2, startTime);

        // Expressive Delayed Vibrato (5.3 Hz)
        const vibratoLfo = this.ctx.createOscillator();
        const vibratoGain = this.ctx.createGain();
        vibratoLfo.frequency.setValueAtTime(5.3, startTime);
        vibratoGain.gain.setValueAtTime(0, startTime);
        vibratoGain.gain.linearRampToValueAtTime(0, startTime + 0.10);
        vibratoGain.gain.linearRampToValueAtTime(freq * 0.018, startTime + Math.min(duration, 0.45));
        vibratoLfo.connect(vibratoGain);
        vibratoGain.connect(osc1.frequency);
        vibratoLfo.start(startTime);
        vibratoLfo.stop(startTime + duration * 1.5);

        bodyFilter.type = 'bandpass';
        bodyFilter.frequency.setValueAtTime(Math.min(3200, Math.max(650, freq * 1.5)), startTime);
        bodyFilter.Q.setValueAtTime(1.6, startTime);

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
        vibratoGain.gain.linearRampToValueAtTime(freq * 0.02, startTime + Math.min(duration, 0.42));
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

        highRollOff.type = 'lowpass';
        highRollOff.frequency.setValueAtTime(4200, startTime);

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
        oscB.frequency.setValueAtTime(freq * 1.0028, startTime);

        oscRing.type = 'sine';
        oscRing.frequency.setValueAtTime(freq * 2.76, startTime);

        const ringGain = this.ctx.createGain();
        ringGain.gain.setValueAtTime(0.18, startTime);

        chimeGain.gain.setValueAtTime(0, startTime);
        chimeGain.gain.linearRampToValueAtTime(0.55, startTime + 0.005);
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
  // PROCEDURAL SOUND EFFECTS (Bats, Skeleton, Ghost, Thunder, Horns, etc.)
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
          clatterFreqs.forEach((cFreq, idx) => {
            const delay = idx * 0.055;
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            osc.type = 'triangle';
            osc.frequency.setValueAtTime(cFreq, now + delay);
            osc.frequency.exponentialRampToValueAtTime(cFreq * 0.8, now + delay + 0.04);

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
