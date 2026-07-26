'use strict';
const { worksheetPage, esc } = require('../lib/page');

function passageBox(title, passage) {
  return `
    <div class="passage-box">
      <p style="margin:0 0 0.06in 0;font-weight:800;font-size:13pt;color:var(--cat-color);">${esc(title)}</p>
      ${passage.map((p) => `<p style="margin:0.04in 0;">${esc(p)}</p>`).join('')}
    </div>`;
}

function mainIdeaSheet({ title, passage, question, choices, answerIndex }) {
  const letters = ['A', 'B', 'C', 'D'];
  const body = `
    ${passageBox(title, passage)}
    <div style="margin-top:0.18in;">
      <p class="q-text">${esc(question)}</p>
      ${choices.map((c, i) => `<div class="choice-row"><span class="letter-tag">${letters[i]}</span>${esc(c)}</div>`).join('')}
    </div>`;
  return worksheetPage({
    category: 'reading',
    title: `Main Idea: ${title}`,
    subtitle: 'Reading Comprehension',
    instructions: 'Read the story. Then circle the letter of the best answer.',
    bodyHtml: body,
  });
}

function detailMCSheet({ title, passage, questions }) {
  const letters = ['A', 'B', 'C', 'D'];
  const body = `
    ${passageBox(title, passage)}
    <div style="margin-top:0.14in;">
      ${questions.map((qq, qi) => `
        <div class="q-block">
          <span class="q-num">${qi + 1}</span><span class="q-text">${esc(qq.question)}</span>
          <div style="margin-left:0.32in;">
            ${qq.choices.map((c, i) => `<div class="choice-row"><span class="letter-tag">${letters[i]}</span>${esc(c)}</div>`).join('')}
          </div>
        </div>`).join('')}
    </div>`;
  return worksheetPage({
    category: 'reading',
    title: `Story Details: ${title}`,
    subtitle: 'Reading Comprehension',
    instructions: 'Read the story. Answer the questions about what happened.',
    bodyHtml: body,
  });
}

function fiveWSheet({ title, passage }) {
  const rows = ['Who?', 'What?', 'When?', 'Where?', 'Why?'];
  const body = `
    ${passageBox(title, passage)}
    <div style="margin-top:0.16in;">
      ${rows.map((r) => `
        <div class="q-block" style="display:flex;align-items:center;gap:0.15in;">
          <span style="min-width:1in;font-weight:800;color:var(--cat-color);font-size:12.5pt;">${r}</span>
          <span class="blank" style="flex:1;min-width:auto;"></span>
        </div>`).join('')}
    </div>`;
  return worksheetPage({
    category: 'reading',
    title: `5 W's: ${title}`,
    subtitle: 'Who · What · When · Where · Why',
    instructions: 'Read the story. Answer each question in a short phrase.',
    bodyHtml: body,
  });
}

function inferenceSheet({ title, passage, question, hint }) {
  const body = `
    ${passageBox(title, passage)}
    <div style="margin-top:0.16in;">
      <div class="ws-instructions" style="background:#fff8e1;border-left-color:#d4a017;">
        <span class="icon">🔎</span><b>Think about it:</b> ${esc(hint)}
      </div>
      <p class="q-text" style="margin-top:0.1in;">${esc(question)}</p>
      <div class="write-lines" style="margin-top:0.15in;">
        <div class="write-line"></div><div class="write-line"></div><div class="write-line"></div>
      </div>
    </div>`;
  return worksheetPage({
    category: 'reading',
    title: `Make an Inference: ${title}`,
    subtitle: 'The story does not tell us everything — use clues to figure it out!',
    instructions: 'Read the story. The answer is not written down — use clues to guess.',
    bodyHtml: body,
  });
}

function sequencingSheet({ title, passage, events }) {
  // deterministic shuffle so printed order != correct order
  const shuffled = events.map((e, i) => ({ e, i })).sort((a, b) => ((a.i * 5 + 3) % events.length) - ((b.i * 5 + 3) % events.length));
  const body = `
    ${passageBox(title, passage)}
    <p style="font-size:11pt;font-weight:700;margin-top:0.15in;">These events are out of order. Write 1, 2, 3, 4 to show what happened first, next, then, and last.</p>
    <div class="grid grid-2" style="margin-top:0.1in;">
      ${shuffled.map(({ e }) => `
        <div class="card" style="display:flex;align-items:center;gap:0.12in;">
          <span class="letter-tag" style="width:0.32in;height:0.32in;border-radius:50%;">&nbsp;</span>
          <span>${esc(e)}</span>
        </div>`).join('')}
    </div>`;
  return worksheetPage({
    category: 'reading',
    title: `Put It In Order: ${title}`,
    subtitle: 'Sequencing Events',
    instructions: 'Read the story. Then number the events in the order they happened.',
    bodyHtml: body,
  });
}

module.exports = { mainIdeaSheet, detailMCSheet, fiveWSheet, inferenceSheet, sequencingSheet };
