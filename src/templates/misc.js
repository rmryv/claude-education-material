'use strict';
const { rawPage, esc, worksheetPage, resetPageCounter } = require('../lib/page');

function coverPage({ title, subtitle, pageCount, categories }) {
  const inner = `
    <div class="cover" style="height:100%;display:flex;flex-direction:column;">
      <div class="kicker">BrightPath Learning</div>
      <div class="frame">
        <h1>${esc(title)}</h1>
        <div class="sub">${esc(subtitle)}</div>
        <div class="pill-row">
          ${categories.map((c) => `<span class="pill">${esc(c)}</span>`).join('')}
        </div>
        <div class="pill" style="display:inline-block;background:rgba(212,160,23,0.15);border-color:#d4a017;color:#f5d787;font-weight:700;">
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
      <h2>What's Inside</h2>
      <p class="lead">${esc(note)}</p>
      ${sections.map((s) => `
        <div class="toc-section">
          <span class="name"><span class="chip" style="background:${s.color};"></span>${esc(s.label)}</span>
          <span class="count">${s.count} pages</span>
        </div>`).join('')}
    </div>`;
  return rawPage(inner, '--cat-color:#1e293b;');
}

// Splits many answer-key entries into full worksheetPage()s, N per page.
function answerKeyPages({ sectionTitle, entries, perPage }) {
  perPage = perPage || 36;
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
      <div style="font-size:11pt;letter-spacing:0.2em;text-transform:uppercase;color:${color};font-weight:800;margin-bottom:0.15in;">Section ${index} of ${total}</div>
      <div style="font-size:34pt;font-weight:800;color:${color};">${esc(label)}</div>
      <div style="width:1.2in;height:5px;background:${color};border-radius:3px;margin-top:0.25in;"></div>
    </div>`;
  return rawPage(inner);
}

module.exports = { coverPage, tocPage, answerKeyPages, dividerPage, resetPageCounter };
