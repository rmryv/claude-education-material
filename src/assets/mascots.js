'use strict';

// Ziggy the Rocket + Twinkle the Star — Kawaii/Chibi treatment (the style
// picked from the design-lab style sampler's 6-way comparison). Pure hand-
// coded SVG, no raster assets. Palette matches the Rocket Squad brand:
//   primary #7C3AED (violet)  secondary #FF3EA5 (pink)
//   accent  #FFD93D (yellow)  accent2   #2FE0C9 (teal)  ink #1b1440

const P = { primary: '#7C3AED', secondary: '#FF3EA5', accent: '#FFD93D', accent2: '#2FE0C9', ink: '#1b1440' };

function svg(inner) {
  return `<svg viewBox="0 0 320 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ziggy the Rocket and Twinkle the Star">${inner}</svg>`;
}
function starPoints(cx, cy, r, rot) {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const a = (i * 36 - 90 + (rot || 0)) * Math.PI / 180;
    const rr = i % 2 === 0 ? r : r * 0.42;
    pts.push(`${(cx + Math.cos(a) * rr).toFixed(1)},${(cy + Math.sin(a) * rr).toFixed(1)}`);
  }
  return pts.join(' ');
}
function sparkle(cx, cy, r, color) {
  return `<path d="M${cx} ${cy - r} Q${cx + r * 0.18} ${cy - r * 0.18} ${cx + r} ${cy} Q${cx + r * 0.18} ${cy + r * 0.18} ${cx} ${cy + r} Q${cx - r * 0.18} ${cy + r * 0.18} ${cx - r} ${cy} Q${cx - r * 0.18} ${cy - r * 0.18} ${cx} ${cy - r} Z" fill="${color}"/>`;
}
// Proportional Twinkle: face scales with the star so it stays legible at any size.
function twinkleAt(cx, cy, r, opts) {
  opts = opts || {};
  const fill = opts.fill || P.accent;
  const ink = opts.ink || P.ink;
  const eyeR = r * 0.15, eyeDX = r * 0.28, eyeDY = -r * 0.04, mouthW = r * 0.11, mouthDY = r * 0.32;
  return `<g>
    <polygon points="${starPoints(cx, cy, r)}" fill="${fill}"/>
    <circle cx="${cx - eyeDX}" cy="${cy + eyeDY}" r="${eyeR}" fill="${ink}"/>
    <circle cx="${cx + eyeDX}" cy="${cy + eyeDY}" r="${eyeR}" fill="${ink}"/>
    <path d="M${cx - eyeDX} ${cy + mouthDY} Q${cx} ${cy + mouthDY + r * 0.22} ${cx + eyeDX} ${cy + mouthDY}" stroke="${ink}" stroke-width="${Math.max(2, mouthW)}" fill="none" stroke-linecap="round"/>
  </g>`;
}

// Full scene: Ziggy (oversized round body, huge sparkly eyes, blush) + Twinkle.
function ziggyAndTwinkle() {
  return svg(`
    <ellipse cx="140" cy="228" rx="55" ry="9" fill="${P.ink}" opacity="0.10"/>
    <ellipse cx="99" cy="168" rx="15" ry="21" fill="${P.secondary}" transform="rotate(-18 99 168)"/>
    <ellipse cx="181" cy="168" rx="15" ry="21" fill="${P.secondary}" transform="rotate(18 181 168)"/>
    <polygon points="118,214 107,194 173,194 162,214" fill="${P.accent}"/>
    <path d="M92 90 C92 40 114 12 140 12 C166 12 188 40 188 90 C188 148 174 188 140 193 C106 188 92 148 92 90 Z" fill="#ffffff" stroke="${P.primary}" stroke-width="4"/>
    <circle cx="140" cy="107" r="50" fill="${P.accent2}"/>
    <circle cx="112" cy="143" r="10" fill="${P.secondary}" opacity="0.55"/>
    <circle cx="168" cy="143" r="10" fill="${P.secondary}" opacity="0.55"/>
    <circle cx="121" cy="101" r="15" fill="#ffffff"/><circle cx="159" cy="101" r="15" fill="#ffffff"/>
    <circle cx="123" cy="105" r="9" fill="${P.ink}"/><circle cx="161" cy="105" r="9" fill="${P.ink}"/>
    <circle cx="126" cy="100" r="3" fill="#fff"/><circle cx="164" cy="100" r="3" fill="#fff"/>
    <path d="M129 129 Q140 137 151 129" stroke="${P.ink}" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${sparkle(38, 40, 10, P.accent)}${sparkle(260, 205, 8, P.secondary)}
    ${twinkleAt(246, 65, 52, { fill: P.accent, ink: P.ink })}
    <circle cx="222" cy="82" r="6" fill="${P.secondary}" opacity="0.5"/><circle cx="270" cy="82" r="6" fill="${P.secondary}" opacity="0.5"/>
  `);
}

module.exports = { ziggyAndTwinkle, PALETTE: P };
