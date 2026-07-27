'use strict';

/*
 * Hand-coded, parameterized SVG illustrations — no external image API,
 * no raster assets. Flat/line-art style, one shared visual language,
 * recolorable per book/recipe via the `accent` param.
 *
 * Every motif function returns a self-contained <svg>...</svg> string with
 * viewBox="0 0 200 200" so they drop into any frame at any size.
 */

function svg(inner, opts) {
  const o = opts || {};
  const bg = o.bg || 'none';
  return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${o.label || ''}">${
    bg !== 'none' ? `<rect width="200" height="200" fill="${bg}"/>` : ''
  }${inner}</svg>`;
}

function steamLines(x, accent, opts) {
  const o = opts || {};
  const h = o.h || 30;
  const y = o.y || 20;
  const w = o.w || 10;
  return `
    <path d="M${x - w} ${y + h} Q ${x - w - 8} ${y + h / 2} ${x - w} ${y} Q ${x - w + 8} ${y - h / 2} ${x - w} ${y - h}"
      stroke="${accent}" stroke-width="4" fill="none" stroke-linecap="round" opacity="0.55"/>
    <path d="M${x + w} ${y + h} Q ${x + w - 8} ${y + h / 2} ${x + w} ${y} Q ${x + w + 8} ${y - h / 2} ${x + w} ${y - h}"
      stroke="${accent}" stroke-width="4" fill="none" stroke-linecap="round" opacity="0.4"/>
    <path d="M${x} ${y + h + 4} Q ${x - 8} ${y + h / 2 + 4} ${x} ${y + 4} Q ${x + 8} ${y - h / 2 + 4} ${x} ${y - h + 4}"
      stroke="${accent}" stroke-width="4" fill="none" stroke-linecap="round" opacity="0.7"/>`;
}

function kettleSteam(accent, secondary, ink) {
  return svg(`
    <g>
      ${steamLines(100, accent, { y: 55, h: 26 })}
      <path d="M55 120 Q55 95 100 95 Q145 95 145 120 L140 165 Q138 175 128 175 L72 175 Q62 175 60 165 Z" fill="${ink}"/>
      <rect x="60" y="118" width="80" height="10" rx="5" fill="${accent}"/>
      <path d="M145 128 Q168 128 168 148 Q168 165 148 165" stroke="${ink}" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path d="M85 95 L80 78 Q90 68 100 78 Q110 68 120 78 L115 95 Z" fill="${accent}"/>
    </g>`, { label: 'Electric kettle with steam' });
}

function airFryerBasket(accent, secondary, ink) {
  return svg(`
    <g>
      <rect x="50" y="55" width="100" height="35" rx="10" fill="${ink}"/>
      <circle cx="118" cy="72" r="8" fill="${accent}"/>
      <path d="M60 95 L70 165 Q71 172 78 172 L122 172 Q129 172 130 165 L140 95 Z" fill="${accent}" opacity="0.18"/>
      <path d="M60 95 L70 165 Q71 172 78 172 L122 172 Q129 172 130 165 L140 95 Z" stroke="${ink}" stroke-width="5" fill="none"/>
      <path d="M75 105 L82 158 M100 105 L100 158 M125 105 L118 158" stroke="${ink}" stroke-width="4" stroke-linecap="round" opacity="0.55"/>
      ${steamLines(100, accent, { y: 40, h: 20 })}
    </g>`, { label: 'Air fryer basket' });
}

function steamerStack(accent, secondary, ink) {
  return svg(`
    <g>
      ${steamLines(100, accent, { y: 35, h: 24 })}
      <rect x="55" y="60" width="90" height="28" rx="6" fill="${accent}" opacity="0.85"/>
      <rect x="60" y="90" width="80" height="28" rx="6" fill="${accent}"/>
      <rect x="50" y="120" width="100" height="30" rx="8" fill="${ink}"/>
      <rect x="65" y="70" width="60" height="6" rx="3" fill="${ink}" opacity="0.3"/>
      <rect x="70" y="100" width="60" height="6" rx="3" fill="${ink}" opacity="0.3"/>
      <ellipse cx="100" cy="150" rx="55" ry="8" fill="${ink}" opacity="0.15"/>
    </g>`, { label: 'Steamer stack with steam' });
}

function microwaveOven(accent, secondary, ink) {
  return svg(`
    <g>
      <rect x="35" y="60" width="130" height="90" rx="10" fill="${ink}"/>
      <rect x="45" y="70" width="85" height="70" rx="6" fill="${accent}" opacity="0.25"/>
      <rect x="45" y="70" width="85" height="70" rx="6" fill="none" stroke="${accent}" stroke-width="4"/>
      <circle cx="145" cy="90" r="9" fill="${accent}"/>
      <rect x="136" y="108" width="18" height="6" rx="3" fill="${accent}" opacity="0.7"/>
      <rect x="136" y="120" width="18" height="6" rx="3" fill="${accent}" opacity="0.7"/>
      <circle cx="88" cy="105" r="18" fill="none" stroke="${ink}" stroke-width="3" opacity="0.4"/>
    </g>`, { label: 'Microwave oven' });
}

function mixingBowlWhisk(accent, secondary, ink) {
  return svg(`
    <g>
      <path d="M50 95 Q100 175 150 95 Z" fill="${accent}"/>
      <path d="M50 95 Q100 175 150 95" fill="none" stroke="${ink}" stroke-width="5"/>
      <ellipse cx="100" cy="95" rx="50" ry="14" fill="${ink}" opacity="0.85"/>
      <path d="M100 45 L100 90 M85 50 L85 88 M115 50 L115 88" stroke="${ink}" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="100" cy="45" rx="16" ry="7" fill="none" stroke="${ink}" stroke-width="4"/>
    </g>`, { label: 'Mixing bowl and whisk' });
}

function choppedVeg(accent, secondary, ink) {
  return svg(`
    <g>
      <rect x="35" y="140" width="130" height="14" rx="4" fill="${ink}" opacity="0.75"/>
      <circle cx="70" cy="120" r="16" fill="${accent}"/>
      <circle cx="70" cy="120" r="16" fill="none" stroke="${ink}" stroke-width="3"/>
      <path d="M62 112 L78 128 M78 112 L62 128" stroke="${ink}" stroke-width="2" opacity="0.3"/>
      <circle cx="105" cy="110" r="13" fill="${ink}" opacity="0.8"/>
      <path d="M130 95 L145 130 L115 130 Z" fill="${accent}" opacity="0.75"/>
      <path d="M130 95 L145 130 L115 130 Z" stroke="${ink}" stroke-width="3" fill="none"/>
    </g>`, { label: 'Chopped vegetables' });
}

function riceBowlSteam(accent, secondary, ink) {
  return svg(`
    <g>
      ${steamLines(100, accent, { y: 55, h: 22 })}
      <path d="M45 110 Q100 100 155 110 L148 130 Q100 140 52 130 Z" fill="${accent}"/>
      <path d="M40 118 Q100 145 160 118 L152 138 Q100 162 48 138 Z" fill="${ink}"/>
      <circle cx="80" cy="112" r="4" fill="#fff" opacity="0.8"/>
      <circle cx="100" cy="107" r="4" fill="#fff" opacity="0.8"/>
      <circle cx="120" cy="113" r="4" fill="#fff" opacity="0.8"/>
    </g>`, { label: 'Bowl of rice with steam' });
}

function spiceJars(accent, secondary, ink) {
  return svg(`
    <g>
      <rect x="45" y="95" width="34" height="55" rx="6" fill="${accent}" opacity="0.85"/>
      <rect x="50" y="80" width="24" height="18" rx="4" fill="${ink}"/>
      <rect x="85" y="105" width="34" height="45" rx="6" fill="${secondary}" opacity="0.85"/>
      <rect x="90" y="90" width="24" height="18" rx="4" fill="${ink}"/>
      <rect x="125" y="90" width="34" height="60" rx="6" fill="${accent}"/>
      <rect x="130" y="75" width="24" height="18" rx="4" fill="${ink}"/>
    </g>`, { label: 'Spice jars' });
}

function teacupSteam(accent, secondary, ink) {
  return svg(`
    <g>
      ${steamLines(100, accent, { y: 55, h: 22, w: 8 })}
      <path d="M65 105 L75 145 Q76 152 84 152 L116 152 Q124 152 125 145 L135 105 Z" fill="${accent}"/>
      <ellipse cx="100" cy="105" rx="35" ry="9" fill="${ink}"/>
      <path d="M135 112 Q155 112 155 128 Q155 142 138 142" stroke="${ink}" stroke-width="6" fill="none" stroke-linecap="round"/>
    </g>`, { label: 'Cup of tea with steam' });
}

function panTawa(accent, secondary, ink) {
  return svg(`
    <g>
      <ellipse cx="95" cy="115" rx="55" ry="18" fill="${ink}"/>
      <ellipse cx="95" cy="110" rx="55" ry="18" fill="${accent}"/>
      <ellipse cx="95" cy="110" rx="40" ry="11" fill="none" stroke="${ink}" stroke-width="3" opacity="0.35"/>
      <rect x="148" y="104" width="42" height="10" rx="5" fill="${ink}"/>
    </g>`, { label: 'Pan on a tawa' });
}

function sproutsBowl(accent, secondary, ink) {
  return svg(`
    <g>
      <path d="M45 115 Q100 135 155 115 L148 138 Q100 152 52 138 Z" fill="${ink}"/>
      <path d="M70 115 Q68 95 76 82" stroke="${secondary}" stroke-width="4" fill="none" stroke-linecap="round"/>
      <circle cx="76" cy="80" r="5" fill="${secondary}"/>
      <path d="M95 110 Q93 88 101 74" stroke="${secondary}" stroke-width="4" fill="none" stroke-linecap="round"/>
      <circle cx="101" cy="72" r="5" fill="${secondary}"/>
      <path d="M120 113 Q122 92 116 80" stroke="${accent}" stroke-width="4" fill="none" stroke-linecap="round"/>
      <circle cx="116" cy="78" r="5" fill="${accent}"/>
    </g>`, { label: 'Bowl of sprouts salad' });
}

function paneerCubes(accent, secondary, ink) {
  return svg(`
    <g>
      <rect x="55" y="90" width="35" height="35" rx="4" fill="${accent}" opacity="0.9"/>
      <rect x="95" y="80" width="35" height="35" rx="4" fill="${accent}"/>
      <rect x="80" y="120" width="35" height="35" rx="4" fill="${ink}" opacity="0.85"/>
      <rect x="120" y="110" width="30" height="30" rx="4" fill="${accent}" opacity="0.7"/>
    </g>`, { label: 'Paneer cubes' });
}

const MOTIFS = {
  kettle: kettleSteam,
  'air-fryer': airFryerBasket,
  steamer: steamerStack,
  microwave: microwaveOven,
  'mixing-bowl': mixingBowlWhisk,
  'chopped-veg': choppedVeg,
  'rice-bowl': riceBowlSteam,
  'spice-jars': spiceJars,
  teacup: teacupSteam,
  pan: panTawa,
  sprouts: sproutsBowl,
  paneer: paneerCubes,
};

/**
 * motif(name, { accent, secondary, ink }) -> svg string
 * Falls back to the kettle motif if `name` isn't recognised, so a typo in
 * recipe data degrades gracefully instead of breaking a render.
 */
function motif(name, colors) {
  const c = colors || {};
  const accent = c.accent || '#c97a00';
  const secondary = c.secondary || '#4c6b4f';
  const ink = c.ink || '#2b2420';
  const fn = MOTIFS[name] || kettleSteam;
  return fn(accent, secondary, ink);
}

module.exports = {
  motif,
  MOTIFS,
  kettleSteam,
  airFryerBasket,
  steamerStack,
  microwaveOven,
  mixingBowlWhisk,
  choppedVeg,
  riceBowlSteam,
  spiceJars,
  teacupSteam,
  panTawa,
  sproutsBowl,
  paneerCubes,
};
