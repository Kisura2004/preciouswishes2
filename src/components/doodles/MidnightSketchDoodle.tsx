import React from 'react';

export const MIDNIGHT_SKETCH_ID = 'midnight-sketch-2027';
export const MIDNIGHT_SKETCH_TITLE = 'Midnight Sketch 2027';

// Pure SVG string in navy (#1B2542) and antique gold (#B8975A) on warm cream (#FFFDF5)
// Drawn onto the 1000 x 1250 doodle canvas underneath the user's ink layer.
export function buildMidnightSketchSvgString(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1250" width="1000" height="1250" fill="none">
  <rect width="1000" height="1250" fill="#FFFDF5" />

  <!-- Subtle notebook border lines -->
  <path d="M56 58 Q500 52 944 60 L942 1192 Q500 1198 58 1190 Z" stroke="#1B2542" stroke-width="2.4" stroke-opacity="0.26" stroke-linecap="round" />
  <path d="M72 74 L928 74 M72 1176 L928 1176" stroke="#B8975A" stroke-width="1.6" stroke-opacity="0.45" stroke-dasharray="10 8" stroke-linecap="round" />

  <!-- Scattered hand-drawn ink stars -->
  <path d="M168 184 L175 212 L203 219 L175 226 L168 254 L161 226 L133 219 L161 212 Z" stroke="#B8975A" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round" />
  <path d="M838 206 L844 228 L866 234 L844 240 L838 262 L832 240 L810 234 L832 228 Z" stroke="#1B2542" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round" />
  <path d="M242 356 L246 372 L262 376 L246 380 L242 396 L238 380 L222 376 L238 372 Z" stroke="#1B2542" stroke-width="2.4" stroke-linejoin="round" />
  <path d="M764 114 L768 128 L782 132 L768 136 L764 150 L760 136 L746 132 L760 128 Z" stroke="#B8975A" stroke-width="2.4" stroke-linejoin="round" />
  <path d="M518 142 L521 154 L533 157 L521 160 L518 172 L515 160 L503 157 L515 154 Z" stroke="#1B2542" stroke-width="2.2" stroke-linejoin="round" />
  <circle cx="310" cy="166" r="4" fill="#B8975A" />
  <circle cx="678" cy="176" r="4" fill="#1B2542" opacity="0.65" />
  <circle cx="152" cy="482" r="3.5" fill="#B8975A" />
  <circle cx="848" cy="462" r="4" fill="#B8975A" />
  <circle cx="584" cy="242" r="3.2" fill="#1B2542" opacity="0.55" />

  <!-- Hand-drawn midnight clock (left-center) -->
  <g transform="translate(362 436) rotate(-3)">
    <!-- Small twin bells and top stem -->
    <path d="M-98 -174 C-128 -182 -142 -150 -120 -130" stroke="#1B2542" stroke-width="4.2" stroke-linecap="round" />
    <path d="M98 -174 C128 -182 142 -150 120 -130" stroke="#1B2542" stroke-width="4.2" stroke-linecap="round" />
    <path d="M0 -184 L0 -212 M-22 -214 L22 -214" stroke="#B8975A" stroke-width="4.6" stroke-linecap="round" />
    <!-- Feet -->
    <path d="M-104 164 L-126 198" stroke="#1B2542" stroke-width="5" stroke-linecap="round" />
    <path d="M104 164 L126 198" stroke="#1B2542" stroke-width="5" stroke-linecap="round" />
    <!-- Outer double sketched ring -->
    <path d="M0 -178 C102 -180 179 -101 178 2 C177 104 98 179 -2 178 C-102 177 -179 98 -178 -2 C-177 -102 -98 -176 0 -178 Z" fill="#FFFDF5" stroke="#1B2542" stroke-width="5" stroke-linecap="round" />
    <path d="M2 -160 C92 -162 162 -91 160 2 C158 93 90 162 -2 160 C-92 158 -162 89 -160 -2 C-158 -92 -88 -158 2 -160 Z" stroke="#B8975A" stroke-width="2.4" stroke-dasharray="18 10" stroke-linecap="round" />
    <!-- Roman numeral ticks & midnight marks -->
    <text x="0" y="-116" text-anchor="middle" fill="#1B2542" font-family="Georgia, 'Times New Roman', serif" font-size="30" font-weight="600">XII</text>
    <text x="122" y="10" text-anchor="middle" fill="#1B2542" font-family="Georgia, 'Times New Roman', serif" font-size="28">III</text>
    <text x="0" y="138" text-anchor="middle" fill="#1B2542" font-family="Georgia, 'Times New Roman', serif" font-size="28">VI</text>
    <text x="-122" y="10" text-anchor="middle" fill="#1B2542" font-family="Georgia, 'Times New Roman', serif" font-size="28">IX</text>
    <!-- Small hour dots -->
    <circle cx="64" cy="-108" r="3.5" fill="#B8975A" />
    <circle cx="110" cy="-62" r="3.5" fill="#B8975A" />
    <circle cx="110" cy="64" r="3.5" fill="#B8975A" />
    <circle cx="64" cy="110" r="3.5" fill="#B8975A" />
    <circle cx="-64" cy="110" r="3.5" fill="#B8975A" />
    <circle cx="-110" cy="64" r="3.5" fill="#B8975A" />
    <circle cx="-110" cy="-62" r="3.5" fill="#B8975A" />
    <circle cx="-64" cy="-108" r="3.5" fill="#B8975A" />
    <!-- Hands pointing directly at midnight (12:00) -->
    <path d="M0 10 L-2 -98" stroke="#1B2542" stroke-width="5.2" stroke-linecap="round" />
    <path d="M0 12 L4 -70" stroke="#B8975A" stroke-width="4.2" stroke-linecap="round" />
    <circle cx="0" cy="0" r="8" fill="#1B2542" />
    <circle cx="0" cy="0" r="3.5" fill="#FFFDF5" />
    <!-- Playful chime arcs beside bells -->
    <path d="M-158 -152 Q-174 -176 -156 -200" stroke="#B8975A" stroke-width="2.6" stroke-linecap="round" />
    <path d="M158 -152 Q174 -176 156 -200" stroke="#B8975A" stroke-width="2.6" stroke-linecap="round" />
  </g>

  <!-- Playful refined pen-sketched champagne coupe (right of clock) -->
  <g transform="translate(716 490) rotate(6)">
    <!-- Rising ink bubbles -->
    <circle cx="-10" cy="-176" r="6" stroke="#B8975A" stroke-width="2.6" />
    <circle cx="14" cy="-206" r="4.5" stroke="#B8975A" stroke-width="2.4" />
    <circle cx="-2" cy="-234" r="3.5" fill="#B8975A" />
    <circle cx="24" cy="-158" r="5" stroke="#1B2542" stroke-width="2" />
    <!-- Coupe rim ellipse -->
    <path d="M-92 -122 C-92 -136 92 -136 92 -122 C92 -107 -92 -107 -92 -122 Z" stroke="#1B2542" stroke-width="4.2" stroke-linecap="round" />
    <!-- Golden liquid line inside bowl -->
    <path d="M-82 -104 Q0 -88 82 -104" stroke="#B8975A" stroke-width="3.2" stroke-linecap="round" />
    <path d="M-68 -94 Q0 -76 68 -94" stroke="#B8975A" stroke-width="1.8" stroke-opacity="0.65" stroke-linecap="round" />
    <!-- Bowl curves -->
    <path d="M-90 -119 C-86 -54 -40 -26 -8 -20" stroke="#1B2542" stroke-width="4.2" stroke-linecap="round" />
    <path d="M90 -119 C86 -54 40 -26 8 -20" stroke="#1B2542" stroke-width="4.2" stroke-linecap="round" />
    <!-- Delicate sketch stem & foot -->
    <path d="M-4 -20 L-2 108 M4 -20 L3 108" stroke="#1B2542" stroke-width="3.6" stroke-linecap="round" />
    <path d="M-12 -18 Q0 -12 12 -18" stroke="#B8975A" stroke-width="2.8" stroke-linecap="round" />
    <path d="M-54 118 C-48 106 48 106 56 118 C56 128 -54 128 -54 118 Z" stroke="#1B2542" stroke-width="4" stroke-linecap="round" />
  </g>

  <!-- Subtle hand-drawn rule & title beneath sketch -->
  <path d="M220 718 Q500 710 780 718" stroke="#B8975A" stroke-width="2.2" stroke-linecap="round" />
  <text x="500" y="796" text-anchor="middle" fill="#1B2542" font-family="Georgia, 'Times New Roman', serif" font-size="78" letter-spacing="8">2027</text>
  <text x="500" y="844" text-anchor="middle" fill="#B8975A" font-family="Georgia, 'Times New Roman', serif" font-size="23" letter-spacing="6">HAPPY NEW YEAR</text>

  <!-- Quiet open ruled writing space at bottom for the sender's own note -->
  <path d="M168 948 Q500 946 832 948" stroke="#1B2542" stroke-width="1.4" stroke-opacity="0.22" stroke-dasharray="6 8" />
  <path d="M168 1028 Q500 1026 832 1028" stroke="#1B2542" stroke-width="1.4" stroke-opacity="0.22" stroke-dasharray="6 8" />
  <path d="M168 1108 Q500 1106 832 1108" stroke="#1B2542" stroke-width="1.4" stroke-opacity="0.22" stroke-dasharray="6 8" />
</svg>`;
}

export function getMidnightSketchDataUrl(): string {
  const svg = buildMidnightSketchSvgString();
  if (typeof window !== 'undefined' && typeof window.btoa === 'function') {
    const encoded = window.btoa(unescape(encodeURIComponent(svg)));
    return `data:image/svg+xml;base64,${encoded}`;
  }
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export function MidnightSketchThumbnail({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Midnight Sketch 2027 hand-drawn clock and coupe doodle preview"
      className={className}
    >
      <rect width="220" height="260" fill="#FFFDF5" />
      <rect x="10" y="10" width="200" height="240" stroke="#1B2542" strokeWidth="1.2" strokeOpacity="0.25" />
      <path d="M16 18 H204 M16 242 H204" stroke="#B8975A" strokeWidth="0.9" strokeOpacity="0.5" strokeDasharray="4 3" />
      {/* Stars */}
      <path d="M36 38 L38 45 L45 47 L38 49 L36 56 L34 49 L27 47 L34 45 Z" stroke="#B8975A" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M182 44 L183.6 50 L189.6 51.6 L183.6 53.2 L182 59.2 L180.4 53.2 L174.4 51.6 L180.4 50 Z" stroke="#1B2542" strokeWidth="1.1" strokeLinejoin="round" />
      {/* Clock */}
      <g transform="translate(80 102) rotate(-3)">
        <path d="M-24 -42 C-31 -44 -34 -36 -29 -31" stroke="#1B2542" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M24 -42 C31 -44 34 -36 29 -31" stroke="#1B2542" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M0 -44 V-50 M-5 -51 H5" stroke="#B8975A" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="0" cy="0" r="42" fill="#FFFDF5" stroke="#1B2542" strokeWidth="2" />
        <circle cx="0" cy="0" r="36" stroke="#B8975A" strokeWidth="0.9" strokeDasharray="5 3" />
        <line x1="0" y1="3" x2="-1" y2="-25" stroke="#1B2542" strokeWidth="2" strokeLinecap="round" />
        <line x1="0" y1="3" x2="1" y2="-17" stroke="#B8975A" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="0" cy="0" r="2.5" fill="#1B2542" />
      </g>
      {/* Coupe */}
      <g transform="translate(160 112) rotate(6)">
        <circle cx="-2" cy="-42" r="2" stroke="#B8975A" strokeWidth="1" />
        <circle cx="4" cy="-50" r="1.5" fill="#B8975A" />
        <ellipse cx="0" cy="-28" rx="22" ry="4.5" stroke="#1B2542" strokeWidth="1.6" />
        <path d="M-19 -23 Q0 -19 19 -23" stroke="#B8975A" strokeWidth="1.2" />
        <path d="M-21 -27 C-20 -12 -9 -5 -2 -4 M21 -27 C20 -12 9 -5 2 -4" stroke="#1B2542" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M-1 -4 V26 M1 -4 V26" stroke="#1B2542" strokeWidth="1.4" />
        <ellipse cx="0" cy="28" rx="13" ry="3" stroke="#1B2542" strokeWidth="1.5" />
      </g>
      <path d="M46 168 Q110 165 174 168" stroke="#B8975A" strokeWidth="1.1" />
      <text x="110" y="196" textAnchor="middle" fill="#1B2542" fontFamily="Georgia, serif" fontSize="22" letterSpacing="3">2027</text>
      <text x="110" y="213" textAnchor="middle" fill="#B8975A" fontFamily="Georgia, serif" fontSize="7.5" letterSpacing="2">HAPPY NEW YEAR</text>
    </svg>
  );
}
