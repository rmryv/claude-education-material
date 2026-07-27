'use strict';
const { rawPage, esc, worksheetPage, resetPageCounter, MASCOT_SVG } = require('../lib/page');

function coverPage({ title, subtitle, pageCount, categories }) {
  const inner = `
    <div class="cover" style="height:100%;display:flex;flex-direction:column;">
      <div class="hero">${MASCOT_SVG}</div>
      <div class="kicker">Rocket Squad Learning Lab</div>
      <div class="frame">
        <h1>${esc(title)}</h1>
        <div class="sub">${esc(subtitle)}</div>
        <div class="pill-row">
          ${categories.map((c) => `<span class="pill">${esc(c)}</span>`).join('')}
        </div>
        <div class="pill" style="display:inline-block;background:rgba(255,217,61,0.15);border-color:#FFD93D;color:#FFE9A3;font-weight:700;">
          ${pageCount}+ No-Prep Printable Pages · Common Core Aligned
        </div>
      </div>
      <div class="foot">Instant Digital Download &bull; Print at Home or School &bull; Personal &amp; Classroom Use</div>
    </div>`;
  return rawPage(inner);
}

function tocPage({ sections, note }) {
  const inner = `
    <div class="toc" style="height:100%;">
      <h2>Mission Briefing</h2>
      <p class="lead">${esc(note)}</p>
      ${sections.map((s, i) => `
        <div class="toc-section">
          <span class="name"><span class="chip" style="background:${s.color};"></span>Mission ${i + 1}: ${esc(s.label)}</span>
          <span class="count">${s.count} page${s.count === 1 ? '' : 's'}</span>
        </div>`).join('')}
    </div>`;
  return rawPage(inner, '--cat-color:#1B1464;');
}

function certificatePage() {
  const inner = `
    <div class="certificate" style="height:100%;display:flex;">
      <div class="cert-frame">
        <div class="hero">${MASCOT_SVG}</div>
        <div class="kicker">Rocket Squad Learning Lab</div>
        <h1>Mission Complete!</h1>
        <div class="cert-sub">This certifies that our newest space cadet finished every mission in this book.</div>
        <div class="cert-name-line">Cadet Name:<span class="fill"></span></div>
        <div class="cert-sign">
          <div><span class="sig">Ziggy</span>Mission Commander</div>
          <div><span class="sig">&#9733;</span>Date</div>
        </div>
      </div>
    </div>`;
  return rawPage(inner);
}

// Splits many answer-key entries into full worksheetPage()s, N per page.
function answerKeyPages({ sectionTitle, entries, perPage }) {
  perPage = perPage || 28;
  const pages = [];
  for (let i = 0; i < entries.length; i += perPage) {
    const chunk = entries.slice(i, i + perPage);
    const body = `<div class="ak-grid">${chunk.map((e) => `
      <div class="ak-entry"><b>${esc(e.id)}.</b> ${esc(e.text)}</div>`).join('')}</div>`;
    pages.push(worksheetPage({
      category: 'answers',
      title: `Answer Key — ${sectionTitle}`,
      subtitle: `Entries ${i + 1}–${Math.min(i + perPage, entries.length)}`,
      instructions: '',
      bodyHtml: body,
    }));
  }
  return pages;
}

function dividerPage({ label, color, bg, index, total }) {
  const inner = `
    <div style="height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;background:${bg};">
      <div style="width:1.4in;margin-bottom:0.2in;">${MASCOT_SVG}</div>
      <div style="font-size:11pt;letter-spacing:0.2em;text-transform:uppercase;color:${color};font-weight:700;margin-bottom:0.1in;">Mission ${index} of ${total}</div>
      <div style="font-family:'Patrick Hand','Nunito',sans-serif;font-size:40pt;font-weight:400;color:${color};">${esc(label)}</div>
      <div style="width:1.2in;height:5px;background:${color};border-radius:3px;margin-top:0.25in;"></div>
    </div>`;
  return rawPage(inner);
}

module.exports = { coverPage, tocPage, certificatePage, answerKeyPages, dividerPage, resetPageCounter };
