'use strict';

const fs = require('fs');
const path = require('path');
const { ziggyAndTwinkle } = require('../assets/mascots');

const STYLES_CSS = fs.readFileSync(path.join(__dirname, 'styles.css'), 'utf8');

const FONTS_DIR = path.join(__dirname, '..', 'fonts');
// Rewrite relative font URLs to absolute file:// paths since this CSS gets
// inlined into HTML files that live in a different directory (build/html/).
const FONTS_CSS = fs.readFileSync(path.join(FONTS_DIR, 'fonts.css'), 'utf8')
  .replace(/url\('([^']+)'\)/g, (m, p1) => `url('file://${path.join(FONTS_DIR, p1)}')`);

const CATEGORIES = {
  phonics: { label: 'Phonics', color: '#7C3AED', bg: '#F1EBFF' },
  sight: { label: 'Sight Words', color: '#A78BFA', bg: '#FBF0FF' },
  grammar: { label: 'Grammar', color: '#0FBFAE', bg: '#E6FBF8' },
  reading: { label: 'Reading Comprehension', color: '#FF3EA5', bg: '#FFEAF5' },
  vocab: { label: 'Vocabulary & Word Skills', color: '#4C6FFF', bg: '#EAF0FF' },
  writing: { label: 'Writing', color: '#F43F5E', bg: '#FFE9EE' },
  answers: { label: 'Answer Key', color: '#4A4470', bg: '#EDEBF5' },
};

const BRAND = 'Rocket Squad Learning Lab';
const PRODUCT_TITLE = "Ziggy's 1st Grade English Mission Pack";
const MASCOT_SVG = ziggyAndTwinkle();

function esc(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}

let pageCounters = {};
function resetPageCounter(cat) { pageCounters[cat] = 0; }
function nextPageNum(cat) {
  pageCounters[cat] = (pageCounters[cat] || 0) + 1;
  return pageCounters[cat];
}

/**
 * Build one worksheet page (a .page <section>).
 * opts: { category, title, subtitle, instructions, bodyHtml, footNote }
 */
function worksheetPage(opts) {
  const cat = CATEGORIES[opts.category] || { label: '', color: '#111', bg: '#eee' };
  const n = nextPageNum(opts.category);
  const instructionsHtml = opts.instructions
    ? `<div class="ws-instructions"><span class="from-mascot">Ziggy says:</span> ${opts.instructions}</div>`
    : '';
  return `
  <section class="page" style="--cat-color:${cat.color}; --cat-bg:${cat.bg};">
    <div class="ws-header">
      <div class="mascot-badge">${MASCOT_SVG}</div>
      <div>
        <div class="ws-brand">${esc(BRAND)}</div>
        <div class="ws-category-tag">${esc(cat.label)}</div>
      </div>
      <div class="ws-title-block">
        <p class="ws-title">${esc(opts.title)}</p>
        ${opts.subtitle ? `<div class="ws-subtitle">${esc(opts.subtitle)}</div>` : ''}
      </div>
      <div class="ws-nameline">
        Name:<span class="fill"></span><br/>
        Date:<span class="fill"></span>
      </div>
    </div>
    ${instructionsHtml}
    <div class="ws-body">${opts.bodyHtml}</div>
    <div class="ws-footer">
      <div><span class="dot"></span>${esc(PRODUCT_TITLE)}</div>
      <div>${esc(opts.footNote || '')}</div>
      <div>${esc(cat.label)} · Page ${n}</div>
    </div>
  </section>`;
}

function rawPage(innerHtml, extraStyle) {
  return `<section class="page" style="${extraStyle || ''}">${innerHtml}</section>`;
}

function documentHtml(title, bodyPagesHtml) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"/>
<title>${esc(title)}</title>
<style>${FONTS_CSS}\n${STYLES_CSS}</style>
</head>
<body>
${bodyPagesHtml.join('\n')}
</body>
</html>`;
}

module.exports = {
  CATEGORIES, BRAND, PRODUCT_TITLE, MASCOT_SVG,
  esc, worksheetPage, rawPage, documentHtml,
  resetPageCounter, nextPageNum,
};
