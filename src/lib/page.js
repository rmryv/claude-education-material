'use strict';

const fs = require('fs');
const path = require('path');

const STYLES_CSS = fs.readFileSync(path.join(__dirname, 'styles.css'), 'utf8');

const CATEGORIES = {
  phonics: { label: 'Phonics', color: '#2f6fed', bg: '#eaf1ff' },
  sight: { label: 'Sight Words', color: '#8b5cf6', bg: '#f3edff' },
  grammar: { label: 'Grammar', color: '#16a34a', bg: '#e9f9ee' },
  reading: { label: 'Reading Comprehension', color: '#ea580c', bg: '#fff1e6' },
  vocab: { label: 'Vocabulary & Word Skills', color: '#0d9488', bg: '#e6f7f5' },
  writing: { label: 'Writing', color: '#db2777', bg: '#fdeaf3' },
  answers: { label: 'Answer Key', color: '#475569', bg: '#eef1f5' },
};

const BRAND = 'BrightPath Learning';
const PRODUCT_TITLE = '1st Grade English Mega Workbook';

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
    ? `<div class="ws-instructions"><span class="icon">✏️</span>${opts.instructions}</div>`
    : '';
  return `
  <section class="page" style="--cat-color:${cat.color}; --cat-bg:${cat.bg};">
    <div class="ws-header">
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
<style>${STYLES_CSS}</style>
</head>
<body>
${bodyPagesHtml.join('\n')}
</body>
</html>`;
}

module.exports = {
  CATEGORIES, BRAND, PRODUCT_TITLE,
  esc, worksheetPage, rawPage, documentHtml,
  resetPageCounter, nextPageNum,
};
