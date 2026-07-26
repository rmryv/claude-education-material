'use strict';

// Small reusable flat-vector icons, viewBox 0 0 100 100, parameterized by
// color so the same shape can be recolored per theme. Used as "picture
// cards" in letter/counting/reasoning activities (no external images).

function wrap(inner, size) {
  size = size || 64;
  return `<svg width="${size}" height="${size}" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
}

const icons = {
  apple(c1, c2) {
    c2 = c2 || '#4a7c3a';
    return wrap(`
      <path d="M50 30 C30 30 20 48 22 65 C24 82 36 90 48 90 C50 90 50 88 52 88 C64 90 76 82 78 65 C80 48 70 30 52 32 Z" fill="${c1}"/>
      <path d="M50 30 C50 22 46 16 40 14" stroke="${c2}" stroke-width="4" fill="none" stroke-linecap="round"/>
      <ellipse cx="60" cy="20" rx="10" ry="6" fill="${c2}" transform="rotate(30 60 20)"/>
    `);
  },
  ball(c1, c2) {
    return wrap(`
      <circle cx="50" cy="50" r="38" fill="${c1}"/>
      <path d="M50 12 A38 38 0 0 1 50 88" fill="none" stroke="${c2}" stroke-width="6"/>
      <path d="M12 50 A38 38 0 0 1 88 50" fill="none" stroke="${c2}" stroke-width="6"/>
      <circle cx="50" cy="50" r="38" fill="none" stroke="${c2}" stroke-width="5"/>
    `);
  },
  sun(c1, c2) {
    c2 = c2 || c1;
    let rays = '';
    for (let i = 0; i < 8; i++) {
      const a = (i * 45) * Math.PI / 180;
      const x1 = 50 + Math.cos(a) * 32, y1 = 50 + Math.sin(a) * 32;
      const x2 = 50 + Math.cos(a) * 46, y2 = 50 + Math.sin(a) * 46;
      rays += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${c2}" stroke-width="7" stroke-linecap="round"/>`;
    }
    return wrap(`${rays}<circle cx="50" cy="50" r="26" fill="${c1}"/>`);
  },
  star(c1) {
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const a = (i * 36 - 90) * Math.PI / 180;
      const r = i % 2 === 0 ? 40 : 17;
      pts.push(`${(50 + Math.cos(a) * r).toFixed(1)},${(50 + Math.sin(a) * r).toFixed(1)}`);
    }
    return wrap(`<polygon points="${pts.join(' ')}" fill="${c1}"/>`);
  },
  fish(c1, c2) {
    c2 = c2 || '#2b2b2b';
    return wrap(`
      <path d="M18 50 C18 34 40 24 62 30 C78 34 86 44 90 50 C86 56 78 66 62 70 C40 76 18 66 18 50 Z" fill="${c1}"/>
      <path d="M18 50 L4 36 L4 64 Z" fill="${c1}"/>
      <circle cx="66" cy="44" r="4" fill="${c2}"/>
      <path d="M35 50 C42 48 50 48 56 50" stroke="${c2}" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.5"/>
    `);
  },
  tree(c1, c2) {
    return wrap(`
      <rect x="44" y="58" width="12" height="30" rx="3" fill="${c2}"/>
      <circle cx="50" cy="42" r="28" fill="${c1}"/>
      <circle cx="30" cy="52" r="18" fill="${c1}"/>
      <circle cx="70" cy="52" r="18" fill="${c1}"/>
    `);
  },
  heart(c1) {
    return wrap(`<path d="M50 85 C10 60 15 25 38 25 C46 25 50 32 50 32 C50 32 54 25 62 25 C85 25 90 60 50 85 Z" fill="${c1}"/>`);
  },
};

module.exports = icons;
