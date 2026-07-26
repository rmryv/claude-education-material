'use strict';

const { themes } = require('./themes/config');
const mascots = require('./assets/mascots');
const icons = require('./assets/icons');
const content = require('./content');

function esc(s) { return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

function iconSvg(name, theme) {
  const p = theme.palette;
  const map = {
    apple: icons.apple(p.primary, theme.id === 'forest' ? '#2F6B3A' : p.secondary),
    ball: icons.ball(p.secondary, p.ink),
    sun: icons.sun(p.accent, p.primary),
    star: icons.star(p.accent),
    fish: icons.fish(p.accent2, p.ink),
    tree: icons.tree(p.accent2, '#6B4226'),
  };
  return map[name];
}

function headerBlock(theme, pageTitle, badgeText) {
  const mascotSvg = mascots[theme.id](theme.palette);
  switch (theme.id) {
    case 'rocket':
      return `
        <div class="top-band">
          <div class="hdr-row">
            <div class="hdr-brand">${esc(theme.seriesName)}</div>
            <div class="mascot-badge">${mascotSvg}</div>
          </div>
          <div class="hdr-title">${esc(pageTitle)}</div>
          <span class="page-badge">${esc(badgeText)}</span>
        </div>`;
    case 'forest':
      return `
        <div class="wood-sign">
          <div class="hdr-row">
            <div class="hdr-brand">${esc(theme.seriesName)}</div>
            <div class="mascot-badge">${mascotSvg}</div>
          </div>
          <div class="hdr-title">${esc(pageTitle)}</div>
        </div>`;
    case 'sunny':
      return `
        <div class="top-band">
          <div class="hdr-row">
            <div class="hdr-brand">${esc(theme.seriesName)}</div>
            <div class="mascot-badge">${mascotSvg}</div>
          </div>
          <div class="hdr-title">${esc(pageTitle)}</div>
          <div class="scallop"></div>
        </div>`;
    case 'academy':
      return `
        <div class="hdr-row" style="justify-content:center;">
          <div class="mascot-badge" style="width:0.7in;">${mascotSvg}</div>
        </div>
        <div class="hdr-brand">${esc(theme.seriesName)}</div>
        <div class="ribbon"><span class="ribbon-inner">${esc(pageTitle)}</span></div>`;
    case 'doodle':
      return `
        <div class="washi l"></div><div class="washi r"></div>
        <div class="hdr-row">
          <div class="torn-title"><span class="hdr-title">${esc(pageTitle)}</span></div>
          <div class="mascot-badge" style="width:0.7in;">${mascotSvg}</div>
        </div>
        <div class="hdr-brand">${esc(theme.seriesName)}</div>`;
    default:
      return `<div class="hdr-row"><div class="hdr-brand">${esc(theme.seriesName)}</div></div><div class="hdr-title">${esc(pageTitle)}</div>`;
  }
}

function pageShell(theme, { pageTitle, badgeText, instruction, bodyHtml, footNote }) {
  return `
  <section class="page theme-${theme.id}">
    ${headerBlock(theme, pageTitle, badgeText || '')}
    <div class="content">
      <div class="instr"><span class="from-mascot">${esc(theme.mascotName)} says:</span> ${instruction}</div>
      <div class="body-area">${bodyHtml}</div>
    </div>
    <div class="footer-row">
      <span>${esc(theme.seriesName)}</span>
      <span class="name-date">Name:<span class="fill"></span></span>
      <span>${esc(footNote || '')}</span>
    </div>
  </section>`;
}

// ---------------- Page 1: Cover ----------------
function renderCover(theme) {
  const c = content.cover;
  const mascotSvg = mascots[theme.id](theme.palette);
  return `
  <section class="page theme-${theme.id} cover-page">
    <div class="cover-hero">${mascotSvg}</div>
    <div class="cover-series">${esc(theme.seriesName)}</div>
    <div class="cover-tagline">${esc(theme.tagline)}</div>
    <div class="cover-level">${esc(c.levelLabel)} &middot; ${esc(c.subtitle)}</div>
    <div class="cover-bullets">
      ${c.bullets.map((b) => `<span class="cover-bullet">${esc(b)}</span>`).join('')}
    </div>
  </section>`;
}

// ---------------- Page 2: Letters & Sounds ----------------
function renderLetters(theme) {
  const d = content.letters;
  const cardsHtml = d.cards.map((card) => `
    <div class="icon-card">
      ${iconSvg(card.icon, theme)}
      <span class="ring"></span>
    </div>`).join('');
  const body = `
    <div class="big-letter-trace">${esc(d.letterUpper)}${esc(d.letterLower)}</div>
    <div class="write-line"></div>
    <p style="font-size:11pt;font-weight:700;margin:0.15in 0 0.1in 0;">Word: ${d.traceWord.split('').join(' ')}</p>
    <div class="grid grid-3">${cardsHtml}</div>`;
  return pageShell(theme, {
    pageTitle: d.pageTitle,
    badgeText: 'Letters',
    instruction: d.instruction,
    bodyHtml: body,
    footNote: 'Letters & Sounds · Page 2',
  });
}

// ---------------- Page 3: Count & Match ----------------
function renderCounting(theme) {
  const d = content.counting;
  const rowsHtml = d.rows.map((row) => {
    let stars = '';
    for (let i = 0; i < row.count; i++) stars += iconSvg('star', theme).replace('<svg ', '<svg style="width:0.55in;height:0.55in;display:inline-block;" ');
    const choices = row.choices.map((n) => `<span class="choice-pill">${n}</span>`).join('');
    return `<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:0.28in;padding-bottom:0.2in;border-bottom:1.5px dotted var(--t-ink-soft);">
      <div style="display:flex;gap:0.06in;">${stars}</div>
      <div>${choices}</div>
    </div>`;
  }).join('');
  return pageShell(theme, {
    pageTitle: d.pageTitle,
    badgeText: 'Numbers',
    instruction: d.instruction,
    bodyHtml: rowsHtml,
    footNote: 'Count & Match · Page 3',
  });
}

// ---------------- Page 4: World Around Us ----------------
function renderWorld(theme) {
  const d = content.world;
  const oddHtml = d.oddRows.map((row) => `
    <div class="grid grid-4" style="margin-bottom:0.2in;">
      ${row.icons.map((ic) => `<div class="icon-card">${iconSvg(ic, theme)}<span class="ring"></span></div>`).join('')}
    </div>`).join('');
  const sizeHtml = d.sizeRows.map((row) => {
    const cards = [0, 1].map((i) => {
      const scale = i === row.bigIndex ? 1.0 : 0.55;
      return `<div class="icon-card" style="padding:${0.1 + 0.14 * scale}in;">
        <div style="width:${0.9 * scale}in;height:${0.9 * scale}in;">${iconSvg('apple', theme)}</div>
        <span class="ring"></span>
      </div>`;
    });
    return `<div class="grid grid-2" style="margin-bottom:0.18in;max-width:3.6in;">${cards.join('')}</div>`;
  }).join('');
  const body = `
    <p style="font-weight:700;font-size:11.5pt;margin:0 0 0.1in 0;">${esc(d.instruction1)}</p>
    ${oddHtml}
    <p style="font-weight:700;font-size:11.5pt;margin:0.1in 0 0.1in 0;">${esc(d.instruction2)}</p>
    ${sizeHtml}`;
  return pageShell(theme, {
    pageTitle: d.pageTitle,
    badgeText: 'Thinking Skills',
    instruction: 'Look closely at each row, then circle your answer.',
    bodyHtml: body,
    footNote: 'World Around Us · Page 4',
  });
}

function renderThemePages(theme) {
  return [renderCover(theme), renderLetters(theme), renderCounting(theme), renderWorld(theme)];
}

module.exports = { renderThemePages, renderCover, renderLetters, renderCounting, renderWorld };
