'use strict';

const { pageShell, esc } = require('../../src/lib/page');
const { motif } = require('../../src/assets/illustrations');

const INK = '#2b2420';
const ACCENT = '#c97a00';
const ACCENT_STRONG = '#a85f00';
const SECONDARY = '#4c6b4f';
const CREAM = '#fdf8ee';

function style(css) {
  return `<style>${css}</style>`;
}

/* ---- 1. Typography-Led Minimal ---- */
function typographyMinimal(book) {
  return pageShell({
    bleed: true,
    numbered: false,
    contentHtml: `
      ${style(`
        .tp-1 { width:100%; height:100%; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; background:${CREAM}; padding:0 0.6in; }
        .tp-1 .kicker { font-family:'Karla',sans-serif; font-size:9.5pt; letter-spacing:0.25em; text-transform:uppercase; color:${ACCENT_STRONG}; margin-bottom:0.35in; }
        .tp-1 h1 { font-family:'Fraunces',serif; font-weight:600; font-size:34pt; line-height:1.08; color:${INK}; }
        .tp-1 .rule { width:0.9in; height:2px; background:${ACCENT}; margin:0.3in auto; }
        .tp-1 .subtitle { font-family:'Fraunces',serif; font-style:italic; font-size:14pt; color:${ACCENT_STRONG}; margin-bottom:0.5in; }
        .tp-1 .tagline { font-family:'Karla',sans-serif; font-size:10.5pt; color:${INK}; opacity:0.75; margin-bottom:0.6in; }
        .tp-1 .author { font-family:'Karla',sans-serif; font-size:9.5pt; letter-spacing:0.12em; text-transform:uppercase; color:${INK}; }
      `)}
      <div class="tp-1">
        <div class="kicker">${esc(book.series)}</div>
        <h1>${esc(book.title)}</h1>
        <div class="rule"></div>
        <div class="subtitle">${esc(book.subtitle)}</div>
        <div class="tagline">${esc(book.tagline)}</div>
        <div class="author">${esc(book.author)}</div>
      </div>`,
  });
}

/* ---- 2. Illustration-Forward Full-Bleed ---- */
function illustrationFullBleed(book) {
  const motifsHtml = ['kettle', 'air-fryer', 'steamer', 'microwave']
    .map((m) => `<div class="tp-2-icon">${motif(m, { accent: '#f2c98a', secondary: '#f2c98a', ink: '#fff' })}</div>`)
    .join('');
  return pageShell({
    bleed: true,
    numbered: false,
    contentHtml: `
      ${style(`
        .tp-2 { width:100%; height:100%; background:${INK}; position:relative; display:flex; flex-direction:column; }
        .tp-2-icons { flex:1; display:flex; align-items:center; justify-content:center; gap:0.35in; padding:0.6in 0.5in 0; }
        .tp-2-icon { width:0.95in; height:0.95in; opacity:0.9; }
        .tp-2-scrim { background:linear-gradient(180deg, rgba(43,36,32,0) 0%, ${INK} 65%); padding:0.5in 0.75in 0.7in; text-align:center; }
        .tp-2 .kicker { font-family:'Karla',sans-serif; font-size:9pt; letter-spacing:0.25em; text-transform:uppercase; color:${ACCENT}; margin-bottom:0.25in; }
        .tp-2 h1 { font-family:'Fraunces',serif; font-weight:600; font-size:30pt; line-height:1.1; color:#fff; }
        .tp-2 .subtitle { font-family:'Fraunces',serif; font-style:italic; font-size:13pt; color:${ACCENT}; margin:0.2in 0 0.15in; }
        .tp-2 .author { font-family:'Karla',sans-serif; font-size:9pt; letter-spacing:0.1em; text-transform:uppercase; color:#f3e9d6; margin-top:0.25in; }
      `)}
      <div class="tp-2">
        <div class="tp-2-icons">${motifsHtml}</div>
        <div class="tp-2-scrim">
          <div class="kicker">${esc(book.series)}</div>
          <h1>${esc(book.title)}</h1>
          <div class="subtitle">${esc(book.subtitle)}</div>
          <div class="author">${esc(book.author)}</div>
        </div>
      </div>`,
  });
}

/* ---- 3. Bento-Grid Modular ---- */
function bentoGrid(book) {
  return pageShell({
    bleed: true,
    numbered: false,
    contentHtml: `
      ${style(`
        .tp-3 { width:100%; height:100%; background:${CREAM}; padding:0.55in; display:grid; grid-template-columns:1.3fr 1fr; grid-template-rows:1fr 0.8fr 0.6fr; gap:0.2in; }
        .tp-3-tile { border-radius:16px; padding:0.3in; display:flex; flex-direction:column; justify-content:center; }
        .tp-3-title { grid-column:1 / 2; grid-row:1 / 3; background:${ACCENT}; color:#fff; }
        .tp-3-title .kicker { font-family:'Karla',sans-serif; font-size:8.5pt; letter-spacing:0.2em; text-transform:uppercase; opacity:0.85; margin-bottom:0.15in; }
        .tp-3-title h1 { font-family:'Fraunces',serif; font-weight:600; font-size:24pt; line-height:1.1; }
        .tp-3-sub { grid-column:2 / 3; grid-row:1 / 2; background:${SECONDARY}; color:#fff; }
        .tp-3-sub .subtitle { font-family:'Fraunces',serif; font-style:italic; font-size:13pt; }
        .tp-3-icon { grid-column:2 / 3; grid-row:2 / 3; background:#fff; border:1px solid #e8dfcb; align-items:center; }
        .tp-3-icon svg { width:0.9in; height:0.9in; margin:0 auto; }
        .tp-3-tagline { grid-column:1 / 2; grid-row:3 / 4; background:#fff; border:1px solid #e8dfcb; }
        .tp-3-tagline p { font-family:'Karla',sans-serif; font-size:10pt; color:${INK}; }
        .tp-3-author { grid-column:2 / 3; grid-row:3 / 4; background:${ACCENT_STRONG}; color:#fff; }
        .tp-3-author p { font-family:'Karla',sans-serif; font-size:9pt; letter-spacing:0.1em; text-transform:uppercase; }
      `)}
      <div class="tp-3">
        <div class="tp-3-tile tp-3-title">
          <div class="kicker">${esc(book.series)}</div>
          <h1>${esc(book.title)}</h1>
        </div>
        <div class="tp-3-tile tp-3-sub"><div class="subtitle">${esc(book.subtitle)}</div></div>
        <div class="tp-3-tile tp-3-icon">${motif('air-fryer', { accent: '#fff', secondary: SECONDARY, ink: ACCENT_STRONG })}</div>
        <div class="tp-3-tile tp-3-tagline"><p>${esc(book.tagline)}</p></div>
        <div class="tp-3-tile tp-3-author"><p>${esc(book.author)}</p></div>
      </div>`,
  });
}

/* ---- 4. Magazine Masthead + Sidebar ---- */
function magazineMasthead(book) {
  return pageShell({
    bleed: true,
    numbered: false,
    contentHtml: `
      ${style(`
        .tp-4 { width:100%; height:100%; background:${CREAM}; display:flex; flex-direction:column; }
        .tp-4-head { border-bottom:4px solid ${INK}; padding:0.5in 0.55in 0.25in; }
        .tp-4-head .kicker { font-family:'Karla',sans-serif; font-size:8.5pt; letter-spacing:0.25em; text-transform:uppercase; color:${ACCENT_STRONG}; }
        .tp-4-head h1 { font-family:'Fraunces',serif; font-weight:700; font-size:30pt; text-transform:uppercase; letter-spacing:0.02em; color:${INK}; }
        .tp-4-body { flex:1; display:flex; }
        .tp-4-sidebar { width:1.5in; background:${ACCENT}; color:#fff; padding:0.3in 0.2in; display:flex; flex-direction:column; justify-content:space-between; }
        .tp-4-sidebar .teaser { font-family:'Karla',sans-serif; font-size:8.5pt; letter-spacing:0.05em; padding:0.1in 0; border-top:1px solid rgba(255,255,255,0.35); }
        .tp-4-main { flex:1; padding:0.4in 0.55in; display:flex; flex-direction:column; justify-content:center; align-items:flex-start; }
        .tp-4-main .subtitle { font-family:'Fraunces',serif; font-style:italic; font-size:15pt; color:${ACCENT_STRONG}; margin-bottom:0.25in; }
        .tp-4-icon-frame { width:1.3in; height:1.3in; border-radius:50%; background:#fff; border:3px solid ${ACCENT}; display:flex; align-items:center; justify-content:center; margin-bottom:0.3in; }
        .tp-4-icon-frame svg { width:0.85in; height:0.85in; }
        .tp-4-main .author { font-family:'Karla',sans-serif; font-size:9.5pt; letter-spacing:0.1em; text-transform:uppercase; color:${INK}; }
      `)}
      <div class="tp-4">
        <div class="tp-4-head">
          <div class="kicker">${esc(book.series)}</div>
          <h1>${esc(book.title)}</h1>
        </div>
        <div class="tp-4-body">
          <div class="tp-4-sidebar">
            <div class="teaser">Crisp &amp; Charred</div>
            <div class="teaser">18 Recipes</div>
            <div class="teaser">2 Servings Each</div>
            <div class="teaser">Zero Deep-Frying</div>
          </div>
          <div class="tp-4-main">
            <div class="tp-4-icon-frame">${motif('air-fryer', { accent: ACCENT, secondary: SECONDARY, ink: INK })}</div>
            <div class="subtitle">${esc(book.subtitle)}</div>
            <div class="author">${esc(book.author)}</div>
          </div>
        </div>
      </div>`,
  });
}

/* ---- 5. Hand-Drawn Kitchen Notebook ---- */
function kitchenNotebook(book) {
  return pageShell({
    bleed: true,
    numbered: false,
    contentHtml: `
      ${style(`
        .tp-5 { width:100%; height:100%; background:${CREAM}; padding:0.5in; }
        .tp-5-frame { width:100%; height:100%; border:2.5px dashed ${ACCENT_STRONG}; border-radius:6px; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; padding:0.4in; position:relative; }
        .tp-5-corner { position:absolute; width:0.85in; height:0.85in; }
        .tp-5-corner.tl { top:0.18in; left:0.18in; }
        .tp-5-corner.br { bottom:0.18in; right:0.18in; transform:rotate(180deg); }
        .tp-5 .kicker { font-family:'Fraunces',serif; font-style:italic; font-size:11pt; color:${ACCENT_STRONG}; margin-bottom:0.2in; }
        .tp-5 h1 { font-family:'Fraunces',serif; font-weight:600; font-style:italic; font-size:28pt; color:${INK}; line-height:1.15; }
        .tp-5 .subtitle { font-family:'Karla',sans-serif; font-size:12pt; color:${INK}; margin:0.3in 0; }
        .tp-5 .tagline { font-family:'Fraunces',serif; font-style:italic; font-size:11pt; color:${SECONDARY}; margin-bottom:0.35in; }
        .tp-5 .author { font-family:'Karla',sans-serif; font-size:9pt; letter-spacing:0.08em; color:${INK}; opacity:0.7; }
      `)}
      <div class="tp-5">
        <div class="tp-5-frame">
          <div class="tp-5-corner tl">${motif('kettle', { accent: ACCENT, secondary: SECONDARY, ink: INK })}</div>
          <div class="tp-5-corner br">${motif('air-fryer', { accent: ACCENT, secondary: SECONDARY, ink: INK })}</div>
          <div class="kicker">${esc(book.series)} — a kitchen notebook</div>
          <h1>${esc(book.title)}</h1>
          <div class="subtitle">${esc(book.subtitle)}</div>
          <div class="tagline">"${esc(book.tagline)}"</div>
          <div class="author">${esc(book.author)}</div>
        </div>
      </div>`,
  });
}

/* ---- 6. Classic Cookbook Plate ---- */
function classicPlate(book) {
  return pageShell({
    bleed: true,
    numbered: false,
    contentHtml: `
      ${style(`
        .tp-6 { width:100%; height:100%; background:${CREAM}; padding:0.45in; }
        .tp-6-border { width:100%; height:100%; border:3px solid ${INK}; padding:0.1in; }
        .tp-6-border-inner { width:100%; height:100%; border:1px solid ${INK}; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; padding:0.4in; }
        .tp-6 .emblem { width:1.1in; height:1.1in; border-radius:50%; border:2px solid ${ACCENT_STRONG}; display:flex; align-items:center; justify-content:center; margin-bottom:0.35in; }
        .tp-6 .emblem svg { width:0.7in; height:0.7in; }
        .tp-6 .kicker { font-family:'Karla',sans-serif; font-size:9pt; letter-spacing:0.3em; text-transform:uppercase; color:${ACCENT_STRONG}; margin-bottom:0.25in; }
        .tp-6 h1 { font-family:'Fraunces',serif; font-weight:500; font-size:26pt; color:${INK}; letter-spacing:0.01em; }
        .tp-6 .rule { width:0.6in; height:1px; background:${INK}; margin:0.25in auto; }
        .tp-6 .subtitle { font-family:'Fraunces',serif; font-style:italic; font-size:13pt; color:${INK}; margin-bottom:0.4in; }
        .tp-6 .author { font-family:'Karla',sans-serif; font-size:9pt; letter-spacing:0.2em; text-transform:uppercase; color:${INK}; }
      `)}
      <div class="tp-6">
        <div class="tp-6-border">
          <div class="tp-6-border-inner">
            <div class="emblem">${motif('air-fryer', { accent: ACCENT_STRONG, secondary: SECONDARY, ink: INK })}</div>
            <div class="kicker">${esc(book.series)}</div>
            <h1>${esc(book.title)}</h1>
            <div class="rule"></div>
            <div class="subtitle">${esc(book.subtitle)}</div>
            <div class="author">${esc(book.author)}</div>
          </div>
        </div>
      </div>`,
  });
}

const concepts = [
  { id: 'typography-minimal', name: 'Typography-Led Minimal', render: typographyMinimal },
  { id: 'illustration-full-bleed', name: 'Illustration-Forward Full-Bleed', render: illustrationFullBleed },
  { id: 'bento-grid', name: 'Bento-Grid Modular', render: bentoGrid },
  { id: 'magazine-masthead', name: 'Magazine Masthead + Sidebar', render: magazineMasthead },
  { id: 'kitchen-notebook', name: 'Hand-Drawn Kitchen Notebook', render: kitchenNotebook },
  { id: 'classic-plate', name: 'Classic Cookbook Plate', render: classicPlate },
];

module.exports = { concepts };
