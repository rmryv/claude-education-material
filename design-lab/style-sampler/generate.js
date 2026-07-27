'use strict';

const fs = require('fs');
const path = require('path');
const mascots = require('./assets/mascot-styles');
const { styles, fontPairings, sample } = require('./content');

const OUT_DIR = path.join(__dirname, 'build', 'html');
fs.mkdirSync(OUT_DIR, { recursive: true });
const BASE_CSS = fs.readFileSync(path.join(__dirname, 'styles.css'), 'utf8');
const FONTS_DIR = path.join(__dirname, 'fonts');
// Rewrite relative font URLs to absolute file:// paths since this CSS gets
// inlined into an HTML file that lives in a different directory (build/html/).
const FONTS_CSS = fs.readFileSync(path.join(FONTS_DIR, 'fonts.css'), 'utf8')
  .replace(/url\('([^']+)'\)/g, (m, p1) => `url('file://${path.join(FONTS_DIR, p1)}')`);

function esc(s) { return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

function mascotPage(pageStyles, partLabel, startIdx) {
  const panels = pageStyles.map((s, i) => `
    <div class="panel">
      <div class="art">${mascots[s.id]()}</div>
      <div class="info">
        <span class="idx">Style ${startIdx + i + 1}</span>
        <h3>${esc(s.name)}</h3>
        <p>${esc(s.blurb)}</p>
      </div>
    </div>`).join('');
  return `
  <section class="page">
    <div class="hd">
      <div class="eyebrow">Rocket Squad Learning Lab · Mascot Style Sampler</div>
      <h1>Same Characters, 6 Illustration Styles ${partLabel}</h1>
      <div class="sub">Ziggy the Rocket &amp; Twinkle the Star, rendered 6 different ways. Pick the treatment, not just the character.</div>
    </div>
    ${panels}
    <div class="footer"><span>Rocket Squad Learning Lab</span><span>Style Sampler</span></div>
  </section>`;
}

function typographyPage() {
  const panels = fontPairings.map((f) => {
    const titleStyle = [
      `font-family:'${f.display.family}'`,
      `font-weight:${f.display.weight}`,
      f.titleUppercase ? 'text-transform:uppercase' : '',
      f.titleTracking ? `letter-spacing:${f.titleTracking}` : '',
    ].filter(Boolean).join(';');
    return `
    <div class="type-panel">
      <div class="cap">${esc(f.name)} <span class="blurb">— ${esc(f.blurb)}</span></div>
      <div class="t-title" style="${titleStyle};">${esc(sample.title)}</div>
      <div class="t-instr" style="font-family:'${f.bodyBold.family}';font-weight:${f.bodyBold.weight};">${esc(sample.instruction)}</div>
      <div class="t-body" style="font-family:'${f.body.family}';font-weight:${f.body.weight};">${esc(sample.body)}</div>
    </div>`;
  }).join('');
  return `
  <section class="page">
    <div class="hd">
      <div class="eyebrow">Rocket Squad Learning Lab · Typography Sampler</div>
      <h1>4 Font Pairings, Real Sample Copy</h1>
      <div class="sub">Same title / instruction / body text, four candidate type systems. Judged independent of mascot style.</div>
    </div>
    ${panels}
    <div class="footer"><span>Rocket Squad Learning Lab</span><span>Style Sampler</span></div>
  </section>`;
}

const pages = [
  mascotPage(styles.slice(0, 3), '(1/2)', 0),
  mascotPage(styles.slice(3, 6), '(2/2)', 3),
  typographyPage(),
];

const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"/><title>Style Sampler</title>
<style>${FONTS_CSS}\n${BASE_CSS}</style></head><body>${pages.join('\n')}</body></html>`;

fs.writeFileSync(path.join(OUT_DIR, 'style-sampler.html'), html, 'utf8');
console.log(`Wrote ${pages.length} pages -> style-sampler.html`);
