'use strict';
const { worksheetPage, esc } = require('../lib/page');

function sentenceBuilderSheet({ setLabel, bank, prompts }) {
  const body = `
    <div class="card" style="margin-bottom:0.16in;background:var(--cat-bg);"><b>Word Bank:</b> ${bank.map((w) => esc(w)).join(' &nbsp;•&nbsp; ')}</div>
    ${prompts.map((p, i) => `
      <div class="q-block">
        <span class="q-num">${i + 1}</span><span class="q-text">${esc(p)}</span>
        <div class="write-lines" style="margin-top:0.06in;"><div class="write-line"></div></div>
      </div>`).join('')}`;
  return worksheetPage({
    category: 'writing',
    title: `Sentence Building: ${setLabel}`,
    subtitle: 'Use the Word Bank',
    instructions: 'Use words from the word bank to write a complete sentence for each prompt.',
    bodyHtml: body,
  });
}

function writingPromptSheet({ prompt, starter }) {
  const body = `
    <div class="card" style="text-align:center;height:3.3in;margin-bottom:0.18in;border:2px dashed var(--line);display:flex;align-items:center;justify-content:center;">
      <span class="small-note">draw a picture here</span>
    </div>
    <p style="font-size:12.5pt;font-weight:700;">${esc(prompt)}</p>
    <p style="font-size:12pt;font-style:italic;color:var(--ink-soft);">${esc(starter)} ______________________________</p>
    <div class="write-lines" style="margin-top:0.12in;">
      <div class="write-line"></div><div class="write-line"></div><div class="write-line"></div><div class="write-line"></div>
    </div>`;
  return worksheetPage({
    category: 'writing',
    title: 'Creative Writing',
    subtitle: 'Draw and Write',
    instructions: 'Draw a picture. Then write two or more sentences.',
    bodyHtml: body,
  });
}

function handwritingSheet({ sentence }) {
  const body = `
    <p class="trace-word" style="font-size:20pt;">${esc(sentence)}</p>
    <div class="write-lines" style="margin-top:0.15in;">
      <div class="write-line"></div>
      <div class="write-line"></div>
      <div class="write-line"></div>
    </div>`;
  return worksheetPage({
    category: 'writing',
    title: 'Handwriting Practice',
    subtitle: 'Copy the Sentence',
    instructions: 'Read the sentence. Trace it, then copy it neatly on the lines below.',
    bodyHtml: body,
  });
}

module.exports = { sentenceBuilderSheet, writingPromptSheet, handwritingSheet };
