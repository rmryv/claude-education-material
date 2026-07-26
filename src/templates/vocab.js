'use strict';
const { worksheetPage, esc } = require('../lib/page');

function compoundWordSheet({ setLabel, pairs }) {
  const body = `
    <p style="font-size:11pt;font-weight:700;">Draw a line to match two small words that make one big compound word. Then write the new word.</p>
    <div class="two-col" style="margin-top:0.1in;">
      <div class="card">
        ${pairs.map((p) => `<div style="font-size:13pt;font-weight:700;padding:0.06in 0;">${esc(p.a)}</div>`).join('')}
      </div>
      <div class="card">
        ${pairs.map((p) => `<div style="font-size:13pt;font-weight:700;padding:0.06in 0;">${esc(p.b)}</div>`).join('')}
      </div>
    </div>
    <p style="font-size:11pt;font-weight:700;margin-top:0.18in;">Now write each compound word:</p>
    <div class="grid grid-2" style="margin-top:0.05in;">
      ${pairs.map((p) => `<div style="display:flex;align-items:center;gap:0.06in;"><span class="small-note">${esc(p.a)}+${esc(p.b)} =</span><span class="blank" style="flex:1;"></span></div>`).join('')}
    </div>`;
  return worksheetPage({
    category: 'vocab',
    title: `Compound Words: ${setLabel}`,
    subtitle: 'Two Words Become One',
    instructions: 'Match the small words. Write the compound word they make.',
    bodyHtml: body,
  });
}

function synonymSheet({ setLabel, pairs, bank }) {
  const body = `
    <div class="card" style="margin-bottom:0.16in;background:var(--cat-bg);"><b>Word Bank:</b> ${bank.map((w) => esc(w)).join(' &nbsp;•&nbsp; ')}</div>
    <p style="font-size:11pt;font-weight:700;">A synonym is a word that means almost the same thing. Write the matching synonym from the word bank.</p>
    <div class="grid grid-2" style="margin-top:0.1in;">
      ${pairs.map((p) => `<div class="choice-row"><b style="min-width:1in;">${esc(p.a)}</b> = <span class="blank" style="flex:1;"></span></div>`).join('')}
    </div>`;
  return worksheetPage({
    category: 'vocab',
    title: `Synonyms: ${setLabel}`,
    subtitle: 'Words That Mean the Same',
    instructions: 'Find the synonym (same-meaning word) for each word.',
    bodyHtml: body,
  });
}

function antonymSheet({ setLabel, pairs, bank }) {
  const body = `
    <div class="card" style="margin-bottom:0.16in;background:var(--cat-bg);"><b>Word Bank:</b> ${bank.map((w) => esc(w)).join(' &nbsp;•&nbsp; ')}</div>
    <p style="font-size:11pt;font-weight:700;">An antonym is a word that means the opposite. Write the matching antonym from the word bank.</p>
    <div class="grid grid-2" style="margin-top:0.1in;">
      ${pairs.map((p) => `<div class="choice-row"><b style="min-width:1in;">${esc(p.a)}</b> &ne; <span class="blank" style="flex:1;"></span></div>`).join('')}
    </div>`;
  return worksheetPage({
    category: 'vocab',
    title: `Antonyms: ${setLabel}`,
    subtitle: 'Words That Mean the Opposite',
    instructions: 'Find the antonym (opposite word) for each word.',
    bodyHtml: body,
  });
}

function pluralSheet({ setLabel, rule, words }) {
  const body = `
    <div class="card" style="margin-bottom:0.16in;background:var(--cat-bg);"><b>Rule:</b> ${esc(rule)}</div>
    <div class="grid grid-2" style="margin-top:0.05in;">
      ${words.map((w) => `<div class="choice-row"><b style="min-width:1in;">${esc(w)}</b> &rarr; <span class="blank" style="flex:1;"></span></div>`).join('')}
    </div>`;
  return worksheetPage({
    category: 'vocab',
    title: `Making Plurals: ${setLabel}`,
    subtitle: 'One Becomes Many',
    instructions: 'Write the plural (more than one) form of each word.',
    bodyHtml: body,
  });
}

function rhymeMatchSheet({ setLabel, groups }) {
  const body = `
    <p style="font-size:11pt;font-weight:700;">Circle the two words in each row that rhyme.</p>
    ${groups.map((g) => `
      <div class="grid grid-3" style="margin-top:0.1in;">
        ${g.words.map((w) => `<div class="card" style="text-align:center;font-size:13pt;font-weight:700;">${esc(w)}</div>`).join('')}
      </div>`).join('')}`;
  return worksheetPage({
    category: 'vocab',
    title: `Rhyming Words: ${setLabel}`,
    subtitle: 'Words That Sound Alike',
    instructions: 'Read each row. Circle the two words that rhyme.',
    bodyHtml: body,
  });
}

module.exports = { compoundWordSheet, synonymSheet, antonymSheet, pluralSheet, rhymeMatchSheet };
