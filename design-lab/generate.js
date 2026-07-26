'use strict';

const fs = require('fs');
const path = require('path');
const { themes } = require('./themes/config');
const { renderThemePages } = require('./render');

const OUT_DIR = path.join(__dirname, 'build', 'html');
fs.mkdirSync(OUT_DIR, { recursive: true });
const STYLES = fs.readFileSync(path.join(__dirname, 'styles.css'), 'utf8');

function doc(title, pagesHtml) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"/><title>${title}</title>
  <style>${STYLES}</style></head><body>${pagesHtml.join('\n')}</body></html>`;
}

const allPages = [];
themes.forEach((theme) => {
  const pages = renderThemePages(theme);
  fs.writeFileSync(path.join(OUT_DIR, `${theme.id}.html`), doc(`${theme.seriesName} — Design Sample`, pages), 'utf8');
  console.log(`${theme.id}: ${pages.length} pages -> ${theme.id}.html`);
  allPages.push(...pages);
});

fs.writeFileSync(path.join(OUT_DIR, '00-all-designs.html'), doc('5 Workbook Series Designs — Comparison', allPages), 'utf8');
console.log(`\nCombined comparison doc: ${allPages.length} pages -> 00-all-designs.html`);
