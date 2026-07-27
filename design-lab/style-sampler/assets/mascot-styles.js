'use strict';

// Six illustration TREATMENTS of the same two characters (Ziggy the rocket +
// Twinkle the star), so the mascot's core design can be judged separately
// from rendering style. Shared palette from the rocket theme:
//   primary #7C3AED (purple)  secondary #FF3EA5 (pink)
//   accent  #FFD93D (yellow)  accent2   #2FE0C9 (teal)
//   ink     #1b1440

const VB = '0 0 320 260';
function svg(inner, defs) {
  return `<svg viewBox="${VB}" xmlns="http://www.w3.org/2000/svg">${defs ? `<defs>${defs}</defs>` : ''}${inner}</svg>`;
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
function star(cx, cy, r, color, rot) {
  return `<polygon points="${starPoints(cx, cy, r, rot)}" fill="${color}"/>`;
}
function sparkle(cx, cy, r, color) {
  return `<path d="M${cx} ${cy - r} Q${cx + r * 0.18} ${cy - r * 0.18} ${cx + r} ${cy} Q${cx + r * 0.18} ${cy + r * 0.18} ${cx} ${cy + r} Q${cx - r * 0.18} ${cy + r * 0.18} ${cx - r} ${cy} Q${cx - r * 0.18} ${cy - r * 0.18} ${cx} ${cy - r} Z" fill="${color}"/>`;
}

// Reusable, properly-proportioned Twinkle: face scales WITH the star so it
// stays legible whether Twinkle is rendered small (badge) or large (kawaii).
function twinkleAt(cx, cy, r, opts) {
  opts = opts || {};
  const fill = opts.fill || P.accent;
  const ink = opts.ink || P.ink;
  const outline = opts.outline;
  const eyeR = r * 0.15, mouthW = r * 0.11, eyeDX = r * 0.28, eyeDY = -r * 0.04, mouthDY = r * 0.32;
  return `<g>
    ${outline ? `<polygon points="${starPoints(cx, cy, r * 1.14)}" fill="#ffffff"/>` : ''}
    <polygon points="${starPoints(cx, cy, r)}" fill="${fill}" ${outline ? `stroke="${ink}" stroke-width="${Math.max(2.5, r * 0.07)}" stroke-linejoin="round"` : ''}/>
    <circle cx="${cx - eyeDX}" cy="${cy + eyeDY}" r="${eyeR}" fill="${ink}"/>
    <circle cx="${cx + eyeDX}" cy="${cy + eyeDY}" r="${eyeR}" fill="${ink}"/>
    <path d="M${cx - eyeDX} ${cy + mouthDY} Q${cx} ${cy + mouthDY + r * 0.22} ${cx + eyeDX} ${cy + mouthDY}" stroke="${ink}" stroke-width="${Math.max(2, mouthW)}" fill="none" stroke-linecap="round"/>
  </g>`;
}

const P = { primary: '#7C3AED', secondary: '#FF3EA5', accent: '#FFD93D', accent2: '#2FE0C9', ink: '#1b1440' };

// ---------------------------------------------------------------
// 1. FLAT BOLD — refined flat vector, two-tone shading, no gradients
// ---------------------------------------------------------------
function flatBold() {
  return svg(`
    <ellipse cx="140" cy="235" rx="58" ry="9" fill="${P.ink}" opacity="0.10"/>
    <polygon points="116,220 98,190 162,190 144,220" fill="${P.accent}"/>
    <polygon points="140,220 140,190 162,190 144,220" fill="#E8B923"/>
    <polygon points="121,210 113,180 149,180 141,210" fill="${P.secondary}"/>
    <polygon points="135,210 135,180 149,180 141,210" fill="#D91A82"/>
    <path d="M90 175 L78 145 Q78 120 98 108 L98 175 Z" fill="${P.secondary}"/>
    <path d="M190 175 L202 145 Q202 120 182 108 L182 175 Z" fill="${P.secondary}"/>
    <path d="M98 65 C98 25 118 5 140 5 C162 5 182 25 182 65 L182 172 Q140 188 98 172 Z" fill="#ffffff"/>
    <path d="M140 5 C162 5 182 25 182 65 L182 172 Q161 180 140 182 Z" fill="#F1EEFB"/>
    <path d="M98 65 C98 25 118 5 140 5 C162 5 182 25 182 65 L182 172 Q140 188 98 172 Z" fill="none" stroke="${P.ink}" stroke-width="4"/>
    <circle cx="140" cy="97" r="42" fill="${P.accent2}" stroke="${P.ink}" stroke-width="4.5"/>
    <path d="M140 55 A42 42 0 0 1 182 97 L140 97 Z" fill="#7BF0DE" opacity="0.6"/>
    <circle cx="125" cy="92" r="9" fill="${P.ink}"/>
    <circle cx="155" cy="92" r="9" fill="${P.ink}"/>
    <path d="M119 112 Q140 130 161 112" stroke="${P.ink}" stroke-width="6" fill="none" stroke-linecap="round"/>
    ${star(30, 205, 10, P.accent)}${star(285, 190, 8, P.secondary)}
    ${twinkleAt(252, 68, 48, { fill: P.accent, ink: P.ink })}
  `);
}

// ---------------------------------------------------------------
// 2. SOFT GLOSS — gradients, blurred drop shadow, glassy highlight
// ---------------------------------------------------------------
function softGloss() {
  const defs = `
    <linearGradient id="bodyG" x1="0" y1="0" x2="0.9" y2="1">
      <stop offset="0" stop-color="#ffffff"/><stop offset="0.55" stop-color="#F1EBFF"/><stop offset="1" stop-color="#CFC0F7"/>
    </linearGradient>
    <radialGradient id="winG" cx="0.32" cy="0.28" r="0.85">
      <stop offset="0" stop-color="#B7FCF1"/><stop offset="0.5" stop-color="#4BE9D2"/><stop offset="1" stop-color="${P.accent2}"/>
    </radialGradient>
    <linearGradient id="finG" x1="0" y1="0" x2="1" y2="0.2">
      <stop offset="0" stop-color="#FF9DD4"/><stop offset="1" stop-color="${P.secondary}"/>
    </linearGradient>
    <radialGradient id="flameG" cx="0.5" cy="0.1" r="0.95">
      <stop offset="0" stop-color="#FFFAD6"/><stop offset="0.55" stop-color="#FFE375"/><stop offset="1" stop-color="${P.accent}"/>
    </radialGradient>
    <filter id="soft" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="6"/></filter>
  `;
  return svg(`
    <ellipse cx="140" cy="232" rx="52" ry="10" fill="${P.ink}" opacity="0.2" filter="url(#soft)"/>
    <path d="M90 178 L76 145 Q76 118 98 106 L98 178 Z" fill="url(#finG)"/>
    <path d="M190 178 L204 145 Q204 118 182 106 L182 178 Z" fill="url(#finG)"/>
    <polygon points="112,218 100,192 180,192 168,218" fill="url(#flameG)" filter="url(#soft)" opacity="0.9"/>
    <polygon points="118,213 108,193 172,193 162,213" fill="url(#flameG)"/>
    <path d="M96 63 C96 24 116 4 140 4 C164 4 184 24 184 63 L184 175 Q140 192 96 175 Z" fill="url(#bodyG)" stroke="#EDE7FA" stroke-width="1.5"/>
    <path d="M104 22 C95 38 99 62 100 92" stroke="#ffffff" stroke-width="11" fill="none" stroke-linecap="round" opacity="0.75"/>
    <circle cx="140" cy="97" r="44" fill="url(#winG)"/>
    <path d="M110 78 A44 44 0 0 1 162 66" stroke="#ffffff" stroke-width="9" fill="none" stroke-linecap="round" opacity="0.8"/>
    <circle cx="125" cy="94" r="8" fill="${P.ink}"/>
    <circle cx="155" cy="94" r="8" fill="${P.ink}"/>
    <circle cx="127.5" cy="90.5" r="2.6" fill="#fff"/><circle cx="157.5" cy="90.5" r="2.6" fill="#fff"/>
    <path d="M120 112 Q140 128 160 112" stroke="${P.ink}" stroke-width="5.5" fill="none" stroke-linecap="round"/>
    ${star(28, 200, 9, P.accent)}
    <ellipse cx="252" cy="118" rx="34" ry="8" fill="${P.ink}" opacity="0.12" filter="url(#soft)"/>
    ${twinkleAt(252, 70, 46, { fill: P.accent, ink: P.ink })}
    <ellipse cx="238" cy="55" rx="9" ry="5" fill="#fff" opacity="0.65" transform="rotate(-20 238 55)"/>
  `, defs);
}

// ---------------------------------------------------------------
// 3. STICKER DIE-CUT — white sticker backing card + bold ink outlines
// ---------------------------------------------------------------
function stickerDieCut() {
  const defs = `<filter id="dshadow" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="0" dy="6" stdDeviation="6" flood-color="#000" flood-opacity="0.22"/></filter>`;
  return svg(`
    <g filter="url(#dshadow)">
      <rect x="18" y="10" width="282" height="228" rx="36" fill="#ffffff"/>
    </g>
    <path d="M90 178 L76 146 Q76 117 98 105 L98 178 Z" fill="${P.secondary}" stroke="${P.ink}" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M190 178 L204 146 Q204 117 182 105 L182 178 Z" fill="${P.secondary}" stroke="${P.ink}" stroke-width="4.5" stroke-linejoin="round"/>
    <polygon points="112,218 98,188 182,188 168,218" fill="${P.accent}" stroke="${P.ink}" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M96 62 C96 22 117 2 140 2 C163 2 184 22 184 62 L184 176 Q140 193 96 176 Z" fill="#ffffff" stroke="${P.ink}" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="140" cy="95" r="43" fill="${P.accent2}" stroke="${P.ink}" stroke-width="4.5"/>
    <ellipse cx="124" cy="80" rx="12" ry="6.5" fill="#ffffff" opacity="0.8" transform="rotate(-25 124 80)"/>
    <circle cx="125" cy="92" r="8" fill="${P.ink}"/>
    <circle cx="155" cy="92" r="8" fill="${P.ink}"/>
    <path d="M119 112 Q140 128 161 112" stroke="${P.ink}" stroke-width="5.5" fill="none" stroke-linecap="round"/>
    ${twinkleAt(246, 100, 42, { fill: P.accent, ink: P.ink, outline: true })}
    ${star(58, 195, 8, P.secondary)}
  `, defs);
}

// ---------------------------------------------------------------
// 4. PAPERCRAFT LAYERED — organic edges, stacked-layer shadows, muted tones
// ---------------------------------------------------------------
function papercraft() {
  const M = { primary: '#8B5FC7', secondary: '#E06A97', accent: '#E8C158', accent2: '#5FBFAE', ink: '#3a3355' };
  const sh = 'opacity="0.16"';
  return svg(`
    <path d="M89 179 L74 150 Q73 121 97 107 L99 180 Z" fill="${M.ink}" ${sh} transform="translate(3 4)"/>
    <path d="M191 179 L206 150 Q207 121 183 107 L181 180 Z" fill="${M.ink}" ${sh} transform="translate(3 4)"/>
    <path d="M89 179 L74 150 Q73 121 97 107 L99 180 Z" fill="${M.secondary}"/>
    <path d="M191 179 L206 150 Q207 121 183 107 L181 180 Z" fill="${M.secondary}"/>
    <path d="M111 221 L96 191 Q140 184 184 191 L169 221 Q140 229 111 221 Z" fill="${M.ink}" ${sh} transform="translate(3 4)"/>
    <path d="M111 221 L96 191 Q140 184 184 191 L169 221 Q140 229 111 221 Z" fill="${M.accent}"/>
    <path d="M95 64 C93 25 116 4 140 6 C165 4 187 25 185 64 L183 174 Q140 190 97 174 Z" fill="${M.ink}" ${sh} transform="translate(4 5)"/>
    <path d="M95 64 C93 25 116 4 140 6 C165 4 187 25 185 64 L183 174 Q140 190 97 174 Z" fill="#FBF9F4" stroke="${M.ink}" stroke-width="2" opacity="0.95"/>
    <path d="M140 96 m-42 0 a42 42 0 1 0 84 0 a42 42 0 1 0 -84 0" fill="${M.ink}" ${sh} transform="translate(3 4)"/>
    <circle cx="140" cy="96" r="42" fill="${M.accent2}"/>
    <circle cx="126" cy="91" r="8" fill="${M.ink}"/>
    <circle cx="154" cy="91" r="8" fill="${M.ink}"/>
    <path d="M120 112 Q140 126 160 112" stroke="${M.ink}" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M30 44 l4 12 12 4 -12 4 -4 12 -4 -12 -12 -4 12 -4 Z" fill="${M.accent}"/>
    <path d="M282 165 l3 9 9 3 -9 3 -3 9 -3 -9 -9 -3 9 -3 Z" fill="${M.accent2}"/>
    <g transform="translate(3 4)">${star(252, 72, 44, M.ink)}</g>
    ${twinkleAt(252, 72, 44, { fill: M.primary, ink: '#ffffff' })}
  `);
}

// ---------------------------------------------------------------
// 5. KAWAII / CHIBI — oversized round body, huge sparkly eyes, blush
// ---------------------------------------------------------------
function kawaii() {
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

// ---------------------------------------------------------------
// 6. BADGE / EMBLEM — mission-patch style, mascot inset in a circular badge
// ---------------------------------------------------------------
function badge() {
  const defs = `<filter id="bshadow" x="-40%" y="-40%" width="180%" height="180%"><feDropShadow dx="0" dy="4" stdDeviation="4" flood-color="#000" flood-opacity="0.25"/></filter>`;
  return svg(`
    <g filter="url(#bshadow)">
      <circle cx="150" cy="120" r="112" fill="${P.ink}"/>
      <circle cx="150" cy="120" r="100" fill="${P.primary}"/>
      <path d="M150 20 A100 100 0 0 1 150 220 Z" fill="#8A4EEC"/>
      <circle cx="150" cy="120" r="100" fill="none" stroke="${P.accent}" stroke-width="5"/>
    </g>
    ${[0, 60, 120, 180, 240, 300].map((a) => {
      const x = 150 + Math.cos((a - 90) * Math.PI / 180) * 88;
      const y = 120 + Math.sin((a - 90) * Math.PI / 180) * 88;
      return star(x, y, 6, P.accent);
    }).join('')}
    <g transform="translate(150 118) scale(0.62) translate(-150 -128)">
      <path d="M126 205 L108 175 L172 175 L154 205 Z" fill="${P.accent}"/>
      <path d="M100 168 L86 138 Q86 111 108 99 L108 172 Z" fill="${P.secondary}"/>
      <path d="M200 168 L214 138 Q214 111 192 99 L192 172 Z" fill="${P.secondary}"/>
      <path d="M108 60 C108 22 128 3 150 3 C172 3 192 22 192 60 L192 168 Q150 184 108 168 Z" fill="#ffffff" stroke="${P.ink}" stroke-width="3.5"/>
      <circle cx="150" cy="88" r="36" fill="${P.accent2}" stroke="${P.ink}" stroke-width="3.5"/>
      <circle cx="138" cy="84" r="6" fill="${P.ink}"/><circle cx="162" cy="84" r="6" fill="${P.ink}"/>
      <path d="M134 100 Q150 112 166 100" stroke="${P.ink}" stroke-width="4" fill="none" stroke-linecap="round"/>
    </g>
    <path d="M52 190 Q150 250 248 190 L248 215 Q150 262 52 215 Z" fill="${P.secondary}" filter="url(#bshadow)"/>
    <text x="150" y="212" text-anchor="middle" font-family="Arial, sans-serif" font-weight="800" font-size="19" fill="#ffffff" letter-spacing="1">MISSION 01</text>
  `, defs);
}

module.exports = {
  flatBold, softGloss, stickerDieCut, papercraft, kawaii, badge,
};
