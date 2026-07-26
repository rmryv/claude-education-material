'use strict';

// Hand-coded vector mascots, one per theme. Pure SVG shapes (no raster
// assets), sized via viewBox so they scale cleanly from a small "mascot
// says" callout up to a full cover-page hero illustration.

function svg(inner) {
  return `<svg viewBox="0 0 220 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="mascot">${inner}</svg>`;
}

function star(cx, cy, r, color) {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const a = (i * 36 - 90) * Math.PI / 180;
    const rr = i % 2 === 0 ? r : r * 0.42;
    pts.push(`${(cx + Math.cos(a) * rr).toFixed(1)},${(cy + Math.sin(a) * rr).toFixed(1)}`);
  }
  return `<polygon points="${pts.join(' ')}" fill="${color}"/>`;
}

// ---- Ziggy the Rocket ----
function rocket(p) {
  return svg(`
    ${star(30, 40, 9, p.accent)} ${star(190, 60, 6, p.accent)} ${star(178, 150, 7, p.accent2)}
    <polygon points="95,235 78,205 142,205 125,235" fill="${p.accent}"/>
    <polygon points="100,225 92,195 128,195 120,225" fill="${p.secondary}"/>
    <path d="M75 200 L60 170 Q60 150 78 140 L78 200 Z" fill="${p.secondary}"/>
    <path d="M145 200 L160 170 Q160 150 142 140 L142 200 Z" fill="${p.secondary}"/>
    <path d="M75 90 C75 45 92 15 110 15 C128 15 145 45 145 90 L145 195 Q110 210 75 195 Z" fill="#ffffff" stroke="${p.primary}" stroke-width="5"/>
    <circle cx="110" cy="112" r="32" fill="${p.accent2}" stroke="${p.primary}" stroke-width="5"/>
    <circle cx="99" cy="108" r="6" fill="${p.ink}"/>
    <circle cx="121" cy="108" r="6" fill="${p.ink}"/>
    <path d="M96 122 Q110 134 124 122" stroke="${p.ink}" stroke-width="4" fill="none" stroke-linecap="round"/>
    <circle cx="88" cy="98" r="5" fill="#ffffff" opacity="0.6"/>
  `);
}

// ---- Buddy the Bear ----
function bear(p) {
  const fur = '#C68B59', furLight = '#EAC9A0', furDark = '#7A5333';
  return svg(`
    <ellipse cx="110" cy="230" rx="46" ry="12" fill="${p.ink}" opacity="0.08"/>
    <circle cx="60" cy="66" r="28" fill="${fur}"/>
    <circle cx="160" cy="66" r="28" fill="${fur}"/>
    <circle cx="60" cy="66" r="14" fill="${furLight}"/>
    <circle cx="160" cy="66" r="14" fill="${furLight}"/>
    <circle cx="110" cy="128" r="72" fill="${fur}"/>
    <ellipse cx="110" cy="150" rx="40" ry="30" fill="${furLight}"/>
    <circle cx="86" cy="118" r="7" fill="${furDark}"/>
    <circle cx="134" cy="118" r="7" fill="${furDark}"/>
    <ellipse cx="110" cy="140" rx="11" ry="8" fill="${furDark}"/>
    <path d="M110 146 Q110 156 98 158" stroke="${furDark}" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M110 146 Q110 156 122 158" stroke="${furDark}" stroke-width="3" fill="none" stroke-linecap="round"/>
    <circle cx="72" cy="150" r="11" fill="${p.secondary}" opacity="0.35"/>
    <circle cx="148" cy="150" r="11" fill="${p.secondary}" opacity="0.35"/>
    <path d="M78 205 L142 205 L110 232 Z" fill="${p.accent2}"/>
    <path d="M78 205 Q110 218 142 205" fill="none" stroke="${p.primary}" stroke-width="3"/>
  `);
}

// ---- Sunny the Sun ----
function sun(p) {
  let rays = '';
  for (let i = 0; i < 10; i++) {
    const a = (i * 36) * Math.PI / 180;
    const x1 = 110 + Math.cos(a) * 58, y1 = 128 + Math.sin(a) * 58;
    const x2 = 110 + Math.cos(a) * 88, y2 = 128 + Math.sin(a) * 88;
    rays += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${i % 2 ? p.secondary : p.primary}" stroke-width="13" stroke-linecap="round"/>`;
  }
  return svg(`
    ${rays}
    <circle cx="110" cy="128" r="56" fill="${p.accent}"/>
    <rect x="80" y="112" width="26" height="18" rx="9" fill="#2B2B2B"/>
    <rect x="114" y="112" width="26" height="18" rx="9" fill="#2B2B2B"/>
    <line x1="106" y1="121" x2="114" y2="121" stroke="#2B2B2B" stroke-width="4"/>
    <circle cx="93" cy="121" r="5" fill="#ffffff" opacity="0.7"/>
    <circle cx="127" cy="121" r="5" fill="#ffffff" opacity="0.7"/>
    <path d="M85 148 Q110 172 135 148" stroke="#2B2B2B" stroke-width="6" fill="none" stroke-linecap="round"/>
    <circle cx="80" cy="150" r="9" fill="${p.secondary}" opacity="0.4"/>
    <circle cx="140" cy="150" r="9" fill="${p.secondary}" opacity="0.4"/>
    <path d="M40 220 A40 40 0 0 1 120 220" fill="none" stroke="${p.primary}" stroke-width="9"/>
    <path d="M52 220 A28 28 0 0 1 108 220" fill="none" stroke="${p.accent}" stroke-width="9"/>
    <path d="M64 220 A16 16 0 0 1 96 220" fill="none" stroke="${p.secondary}" stroke-width="9"/>
    <circle cx="40" cy="222" r="10" fill="#ffffff"/>
    <circle cx="120" cy="222" r="10" fill="#ffffff"/>
  `);
}

// ---- Professor Hoot the Owl ----
function owl(p) {
  const feather = '#8C6E4B', featherLight = '#B89A72';
  return svg(`
    <ellipse cx="110" cy="190" rx="58" ry="58" fill="${feather}"/>
    <ellipse cx="110" cy="195" rx="32" ry="40" fill="${p.bg}"/>
    <circle cx="110" cy="102" r="54" fill="${feather}"/>
    <ellipse cx="70" cy="205" rx="14" ry="20" fill="${feather}" transform="rotate(-15 70 205)"/>
    <ellipse cx="150" cy="205" rx="14" ry="20" fill="${feather}" transform="rotate(15 150 205)"/>
    <circle cx="86" cy="96" r="23" fill="#ffffff"/>
    <circle cx="134" cy="96" r="23" fill="#ffffff"/>
    <circle cx="86" cy="96" r="9" fill="${p.ink}"/>
    <circle cx="134" cy="96" r="9" fill="${p.ink}"/>
    <circle cx="86" cy="96" r="23" fill="none" stroke="${p.accent}" stroke-width="4"/>
    <circle cx="134" cy="96" r="23" fill="none" stroke="${p.accent}" stroke-width="4"/>
    <line x1="109" y1="96" x2="111" y2="96" stroke="${p.accent}" stroke-width="4"/>
    <line x1="63" y1="92" x2="50" y2="86" stroke="${p.accent}" stroke-width="4"/>
    <line x1="157" y1="92" x2="170" y2="86" stroke="${p.accent}" stroke-width="4"/>
    <polygon points="110,110 101,124 119,124" fill="${p.accent}"/>
    <polygon points="46,52 174,52 196,68 24,68" fill="${p.primary}"/>
    <rect x="95" y="52" width="30" height="14" fill="${p.primary}"/>
    <line x1="110" y1="52" x2="110" y2="36" stroke="${p.accent}" stroke-width="3"/>
    <circle cx="110" cy="34" r="6" fill="${p.accent}"/>
    <rect x="150" y="215" width="26" height="18" rx="2" fill="${featherLight}" stroke="${p.ink}" stroke-width="2"/>
    <line x1="154" y1="220" x2="172" y2="220" stroke="${p.ink}" stroke-width="1.5"/>
    <line x1="154" y1="225" x2="172" y2="225" stroke="${p.ink}" stroke-width="1.5"/>
  `);
}

// ---- Pip the Doodle Pencil ----
function pencil(p) {
  return svg(`
    <path d="M65 145 C40 150, 32 168, 40 185" stroke="${p.primary}" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M155 145 C180 150, 188 168, 180 185" stroke="${p.primary}" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M92 205 C86 222, 82 235, 88 248" stroke="${p.primary}" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M128 205 C134 222, 138 235, 132 248" stroke="${p.primary}" stroke-width="7" fill="none" stroke-linecap="round"/>
    <rect x="78" y="60" width="44" height="150" rx="16" fill="${p.primary}"/>
    <rect x="78" y="98" width="44" height="16" fill="${p.accent2}"/>
    <rect x="78" y="26" width="44" height="38" rx="16" fill="#FFB3C6"/>
    <polygon points="78,210 122,210 100,248" fill="#E8C39E"/>
    <circle cx="100" cy="243" r="5" fill="#3a3a3a"/>
    <circle cx="92" cy="140" r="5" fill="${p.ink}"/>
    <circle cx="108" cy="140" r="5" fill="${p.ink}"/>
    <path d="M90 155 Q96 162 102 156 Q108 150 114 158" stroke="${p.ink}" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    ${star(45, 90, 8, p.accent)} ${star(178, 100, 6, p.secondary)}
  `);
}

module.exports = {
  rocket, forest: bear, sunny: sun, academy: owl, doodle: pencil,
};
