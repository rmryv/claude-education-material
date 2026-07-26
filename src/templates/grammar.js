'use strict';
const { worksheetPage, esc } = require('../lib/page');

function fillBlankSheet({ topic, subtitle, instructions, bank, items }) {
  const bankHtml = bank ? `
    <div class="card" style="margin-bottom:0.18in;background:var(--cat-bg);">
      <b>Word Bank:</b> ${bank.map((w) => esc(w)).join(' &nbsp;•&nbsp; ')}
    </div>` : '';
  const body = `
    ${bankHtml}
    ${items.map((it, i) => `
      <div class="q-block">
        <span class="q-num">${i + 1}</span>
        <span class="q-text">${it.sentence.replace('___', '<span class="blank"></span>')}</span>
      </div>`).join('')}`;
  return worksheetPage({
    category: 'grammar',
    title: topic,
    subtitle,
    instructions,
    bodyHtml: body,
  });
}

function circleChoiceSheet({ topic, subtitle, instructions, items }) {
  const body = items.map((it, i) => `
    <div class="q-block">
      <span class="q-num">${i + 1}</span>
      <span class="q-text">${esc(it.sentence)}</span>
      <div style="margin-left:0.32in;margin-top:0.05in;">
        ${it.choices.map((c) => `<span class="choice-row"><span class="choice-bubble"></span>${esc(c)}</span>&nbsp;&nbsp;&nbsp;`).join('')}
      </div>
    </div>`).join('');
  return worksheetPage({
    category: 'grammar',
    title: topic,
    subtitle,
    instructions,
    bodyHtml: body,
  });
}

function sortSheet({ topic, subtitle, instructions, bank, groupA, groupB }) {
  const body = `
    <div class="card" style="margin-bottom:0.18in;background:var(--cat-bg);">
      <b>Word Bank:</b> ${bank.map((w) => esc(w)).join(' &nbsp;•&nbsp; ')}
    </div>
    <div class="two-col">
      <div class="card">
        <p style="font-weight:800;text-align:center;color:var(--cat-color);">${esc(groupA)}</p>
        <div class="write-lines"><div class="write-line"></div><div class="write-line"></div><div class="write-line"></div><div class="write-line"></div></div>
      </div>
      <div class="card">
        <p style="font-weight:800;text-align:center;color:var(--cat-color);">${esc(groupB)}</p>
        <div class="write-lines"><div class="write-line"></div><div class="write-line"></div><div class="write-line"></div><div class="write-line"></div></div>
      </div>
    </div>`;
  return worksheetPage({
    category: 'grammar',
    title: topic,
    subtitle,
    instructions,
    bodyHtml: body,
  });
}

function identifySheet({ topic, subtitle, instructions, items }) {
  const body = items.map((it, i) => `
    <div class="q-block">
      <span class="q-num">${i + 1}</span>
      <span class="q-text">${esc(it.sentence)}</span>
      <div style="margin-left:0.32in;margin-top:0.04in;">
        <span class="small-note">Write it here: </span><span class="blank" style="min-width:1.6in;"></span>
      </div>
    </div>`).join('');
  return worksheetPage({
    category: 'grammar',
    title: topic,
    subtitle,
    instructions,
    bodyHtml: body,
  });
}

module.exports = { fillBlankSheet, circleChoiceSheet, sortSheet, identifySheet };
