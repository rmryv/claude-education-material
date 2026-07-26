'use strict';
const { worksheetPage, esc } = require('../lib/page');

// Type A: Read it, Trace it, Write it
function sightWordTraceWrite({ word, sentence }) {
  const blanked = sentence.replace(new RegExp(`\\b${word}\\b`, 'i'), '<span class="blank" style="min-width:1.1in;"></span>');
  const body = `
    <div style="text-align:center;margin-bottom:0.15in;">
      <span class="word-box">${esc(word)}</span>
    </div>
    <p style="font-size:11pt;font-weight:700;">Trace it:</p>
    <p class="trace-word">${esc(word)} &nbsp; ${esc(word)}</p>
    <p style="font-size:11pt;font-weight:700;margin-top:0.1in;">Write it 4 times:</p>
    <div class="write-lines">
      <div class="write-line"></div>
      <div class="write-line"></div>
      <div class="write-line"></div>
      <div class="write-line"></div>
    </div>
    <div style="margin-top:0.22in;">
      <p style="font-size:11pt;font-weight:700;">Use it in a sentence:</p>
      <p style="font-size:13pt;">${blanked}</p>
    </div>
    <div style="margin-top:0.15in;">
      <p style="font-size:11pt;font-weight:700;">Now write your own sentence with "${esc(word)}":</p>
      <div class="write-lines"><div class="write-line"></div></div>
    </div>`;
  return worksheetPage({
    category: 'sight',
    title: `Sight Word: "${word}"`,
    subtitle: 'Read It · Trace It · Write It',
    instructions: 'Read the word out loud. Trace it, write it, then use it in a sentence.',
    bodyHtml: body,
  });
}

// Type B: Find it & Build it (word search grid + cut-apart letter spelling)
function sightWordFindBuild({ word, sentence, distractors }) {
  const pool = [];
  const targetCount = 6;
  for (let i = 0; i < targetCount; i++) pool.push(word);
  let di = 0;
  while (pool.length < 24) { pool.push(distractors[di % distractors.length]); di++; }
  // deterministic shuffle
  for (let i = pool.length - 1; i > 0; i--) {
    const j = (i * 7 + word.length * 13) % (i + 1);
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  const letters = word.split('');
  const blanked = sentence.replace(new RegExp(`\\b${word}\\b`, 'i'), '<span class="blank" style="min-width:1.1in;"></span>');
  const body = `
    <p style="font-size:11pt;font-weight:700;">Find and circle "<b>${esc(word)}</b>" every time you see it below:</p>
    <div class="grid grid-4" style="margin:0.1in 0 0.2in 0;">
      ${pool.map((w) => `<div style="text-align:center;font-size:12pt;font-weight:600;border:1px solid var(--line);border-radius:5px;padding:3px;">${esc(w)}</div>`).join('')}
    </div>
    <p style="font-size:11pt;font-weight:700;">Cut apart the letters and put them in order to build "<b>${esc(word)}</b>":</p>
    <div style="display:flex;gap:0.1in;margin:0.08in 0 0.2in 0;flex-wrap:wrap;">
      ${letters.map((l) => `<span class="cut-box">${esc(l)}</span>`).join('')}
    </div>
    <p style="font-size:11pt;font-weight:700;">Use "${esc(word)}" in this sentence:</p>
    <p style="font-size:13pt;">${blanked}</p>`;
  return worksheetPage({
    category: 'sight',
    title: `Sight Word: "${word}"`,
    subtitle: 'Find It · Build It · Use It',
    instructions: `Look for the word "<b>${esc(word)}</b>" in the grid, then rebuild it letter by letter.`,
    bodyHtml: body,
  });
}

module.exports = { sightWordTraceWrite, sightWordFindBuild };
