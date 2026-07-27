'use strict';

const fs = require('fs');
const path = require('path');

const STYLES_CSS = fs.readFileSync(path.join(__dirname, 'styles.css'), 'utf8');

const FONTS_DIR = path.join(__dirname, '..', 'fonts');
// Rewrite relative font URLs to absolute file:// paths since this CSS gets
// inlined into HTML files that live in a different directory (build/html/).
const FONTS_CSS = fs
  .readFileSync(path.join(FONTS_DIR, 'fonts.css'), 'utf8')
  .replace(/url\('([^']+)'\)/g, (m, p1) => `url('file://${path.join(FONTS_DIR, p1)}')`);

// KDP 6x9in trim + 0.125in bleed on every side.
const PAGE_WIDTH_IN = 6.125;
const PAGE_HEIGHT_IN = 9.25;
const MARGIN_IN = 0.75;

function esc(str) {
  return String(str == null ? '' : str).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }[c]));
}

let pageCounter = 0;
function resetPageCounter() {
  pageCounter = 0;
}
function nextPageNum() {
  pageCounter += 1;
  return pageCounter;
}
function peekPageNum() {
  return pageCounter;
}

/**
 * Low-level page primitive. Every book page (front matter, recipe, divider,
 * back matter) is one of these.
 *
 * opts:
 *   contentHtml  - inner HTML for the live content area (already positioned
 *                  inside the safe margin unless bleed is true)
 *   bleed        - if true, contentHtml fills the full physical canvas
 *                  (cover art, dividers) instead of the safe-margin box
 *   numbered     - if true, consumes the global counter and renders a folio
 *                  number in the footer; front matter pages (title, TOC,
 *                  copyright) should pass false
 *   pageClass    - extra class(es) on the outer <section class="page">
 *   footerLeft   - optional small running-header/footer text (e.g. book title)
 */
function pageShell(opts) {
  const bleed = !!opts.bleed;
  const numbered = !!opts.numbered;
  const pageClass = opts.pageClass || '';
  const folio = numbered ? nextPageNum() : null;

  const footer = numbered
    ? `<div class="folio"><span class="folio-left">${esc(opts.footerLeft || '')}</span><span class="folio-num">${folio}</span></div>`
    : '';

  return `
  <section class="page${bleed ? ' page--bleed' : ''} ${pageClass}">
    <div class="page-content">${opts.contentHtml}</div>
    ${footer}
  </section>`;
}

function documentHtml(title, pagesHtml) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>${esc(title)}</title>
<style>
${FONTS_CSS}
${STYLES_CSS}
</style>
</head>
<body>
${pagesHtml.join('\n')}
</body>
</html>`;
}

module.exports = {
  esc,
  resetPageCounter,
  nextPageNum,
  peekPageNum,
  pageShell,
  documentHtml,
  PAGE_WIDTH_IN,
  PAGE_HEIGHT_IN,
  MARGIN_IN,
};
