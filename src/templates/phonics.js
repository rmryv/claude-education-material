'use strict';
const { worksheetPage, esc } = require('../lib/page');

function wordGrid(words, opts) {
  opts = opts || {};
  const cols = opts.cols || 3;
  const circle = !!opts.circleable;
  return `<div class="grid grid-${cols}" style="margin-top:0.15in;">${words.map((w) => `
    <div class="card" style="text-align:center;display:flex;align-items:center;justify-content:center;gap:0.12in;">
      <span style="font-size:15pt;font-weight:700;">${esc(w)}</span>
      ${circle ? '<span class="ring"></span>' : ''}
    </div>`).join('')}</div>`;
}

// 1. Short/long vowel sound hunt: read words, circle ones with the target sound
function vowelSoundHunt({ vowelLabel, soundExample, words, targetCount }) {
  const body = `
    <p style="font-size:12pt;">The <b>${esc(vowelLabel)}</b> sound is the sound you hear in <b>${esc(soundExample)}</b>.</p>
    <p style="font-size:11pt;" class="small-note">Find and circle ${targetCount || 'the'} words below that have this sound.</p>
    ${wordGrid(words, { cols: 4, circleable: true })}
    <div style="margin-top:0.25in;">
      <p style="font-size:11pt;font-weight:700;">Now write 2 words with the ${esc(vowelLabel)} sound:</p>
      <div class="write-lines"><div class="write-line"></div></div>
    </div>`;
  return worksheetPage({
    category: 'phonics',
    title: `${vowelLabel} Sound Hunt`,
    subtitle: 'Vowel Sounds',
    instructions: `Read each word out loud. Circle the words that have the <b>${esc(vowelLabel)}</b> sound.`,
    bodyHtml: body,
  });
}

// 2. Word family build
function wordFamilyBuild({ family, beginnings, words }) {
  const body = `
    <div style="text-align:center;margin-bottom:0.2in;">
      <span class="word-box">-${esc(family)}</span>
    </div>
    <p style="font-size:11pt;font-weight:700;">Word Bank:</p>
    <div class="grid grid-4" style="margin-bottom:0.2in;">
      ${words.map((w) => `<div class="card" style="text-align:center;font-weight:700;font-size:13pt;">${esc(w)}</div>`).join('')}
    </div>
    <p style="font-size:11pt;font-weight:700;">Build new words! Add a beginning sound to <b>-${esc(family)}</b>:</p>
    <div class="grid grid-3">
      ${beginnings.map((b) => `<div class="card" style="text-align:center;">${esc(b)} + <span style="color:var(--cat-color);font-weight:700;">-${esc(family)}</span> = <span class="blank" style="min-width:0.9in;"></span></div>`).join('')}
    </div>
    <p style="font-size:11pt;font-weight:700;margin-top:0.2in;">Write 2 more -${esc(family)} words of your own:</p>
    <div class="write-lines"><div class="write-line"></div></div>`;
  return worksheetPage({
    category: 'phonics',
    title: `-${family} Word Family`,
    subtitle: 'Word Families',
    instructions: `Read the -<b>${esc(family)}</b> words. Then build new words of your own!`,
    bodyHtml: body,
  });
}

// 3. Blend / digraph practice (works for both consonant blends and digraphs)
function lettersSoundPractice({ letters, kind, words, sentence }) {
  const body = `
    <div style="text-align:center;margin-bottom:0.2in;">
      <span class="word-box">${esc(letters)}</span>
    </div>
    <p style="font-size:11pt;font-weight:700;">Circle the letters <b>${esc(letters)}</b> in each word:</p>
    <ul class="badge-list">
      ${words.map((w) => `<li><span style="font-size:14pt;font-weight:700;">${esc(w)}</span></li>`).join('')}
    </ul>
    <div style="margin-top:0.15in;">
      <p style="font-size:11pt;font-weight:700;">Fill in the blank with <b>${esc(letters)}</b>:</p>
      <p style="font-size:13pt;">${sentence}</p>
    </div>
    <p style="font-size:11pt;font-weight:700;margin-top:0.15in;">Write 2 of your own words with <b>${esc(letters)}</b>:</p>
    <div class="write-lines"><div class="write-line"></div></div>`;
  return worksheetPage({
    category: 'phonics',
    title: kind === 'digraph' ? `Digraph: ${letters}` : `Blend: ${letters}`,
    subtitle: kind === 'digraph' ? 'Consonant Digraphs' : 'Consonant Blends',
    instructions: `Practice the letter sound <b>${esc(letters)}</b>.`,
    bodyHtml: body,
  });
}

// 4. Beginning / ending sound match
function soundPositionMatch({ letter, position, matchWords, distractorWords }) {
  const all = matchWords.map((w) => ({ w, hit: true })).concat(distractorWords.map((w) => ({ w, hit: false })));
  // simple deterministic shuffle for variety
  const shuffled = all.sort((a, b) => (a.w.length + a.w.charCodeAt(0)) - (b.w.length + b.w.charCodeAt(0)));
  const body = `
    <p style="font-size:11pt;">Circle the words that ${position === 'end' ? 'end' : 'begin'} with the letter <b>${esc(letter)}</b>.</p>
    ${wordGrid(shuffled.map((x) => x.w), { cols: 4, circleable: true })}
    <p style="font-size:11pt;font-weight:700;margin-top:0.2in;">Write 2 words that ${position === 'end' ? 'end' : 'start'} with <b>${esc(letter)}</b>:</p>
    <div class="write-lines"><div class="write-line"></div></div>`;
  return worksheetPage({
    category: 'phonics',
    title: `${position === 'end' ? 'Ending' : 'Beginning'} Sound: ${letter.toUpperCase()}`,
    subtitle: position === 'end' ? 'Ending Sounds' : 'Beginning Sounds',
    instructions: `Listen for the ${position === 'end' ? 'ending' : 'beginning'} sound <b>${esc(letter)}</b>.`,
    bodyHtml: body,
  });
}

module.exports = { vowelSoundHunt, wordFamilyBuild, lettersSoundPractice, soundPositionMatch };
