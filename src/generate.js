'use strict';

const fs = require('fs');
const path = require('path');

const { documentHtml, resetPageCounter, CATEGORIES, PRODUCT_TITLE } = require('./lib/page');
const { coverPage, tocPage, certificatePage, answerKeyPages, dividerPage } = require('./templates/misc');
const phonicsT = require('./templates/phonics');
const sightT = require('./templates/sight');
const grammarT = require('./templates/grammar');
const readingT = require('./templates/reading');
const vocabT = require('./templates/vocab');
const writingT = require('./templates/writing');

const phonicsData = require('./data/phonics');
const sightData = require('./data/sight-words');
const grammarData = require('./data/grammar');
const vocabData = require('./data/vocabulary');
const writingData = require('./data/writing');
const readingData = require('./data/comprehension');

const OUT_DIR = path.join(__dirname, '..', 'build', 'html');
fs.mkdirSync(OUT_DIR, { recursive: true });

const LETTERS = ['A', 'B', 'C', 'D'];

// deterministic shuffle (Fisher-Yates with fixed seed based on index)
function shuffle(arr, seed) {
  const a = arr.slice();
  let s = seed || 1;
  for (let i = a.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = Math.floor((s / 233280) * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ---------------------------------------------------------------
// PHONICS
// ---------------------------------------------------------------
function buildPhonics() {
  resetPageCounter('phonics');
  const pages = [];
  const answers = [];
  let n = 0;

  phonicsData.vowelHunts.forEach((v) => {
    n += 1;
    const words = v.words.map((w) => w[0]);
    const targetCount = v.words.filter((w) => w[1]).length;
    pages.push(phonicsT.vowelSoundHunt({ vowelLabel: v.vowelLabel, soundExample: v.soundExample, words, targetCount }));
    const matched = v.words.filter((w) => w[1]).map((w) => w[0]).join(', ');
    answers.push({ id: `PH-${n}`, text: `${v.vowelLabel} Sound Hunt — circle: ${matched}` });
  });

  phonicsData.wordFamilies.forEach((f) => {
    n += 1;
    pages.push(phonicsT.wordFamilyBuild({ family: f.family, beginnings: f.beginnings, words: f.words }));
    const built = f.beginnings.map((b, i) => `${b}+${f.family}=${f.words[i]}`).join(', ');
    answers.push({ id: `PH-${n}`, text: `-${f.family} Word Family — ${built}` });
  });

  phonicsData.blendsDigraphs.forEach((b) => {
    n += 1;
    const sentenceHtml = b.sentenceText.replace('__BLANK__', '<span class="blank" style="min-width:1.1in;"></span>');
    pages.push(phonicsT.lettersSoundPractice({ letters: b.letters, kind: b.kind, words: b.words, sentence: sentenceHtml }));
    answers.push({ id: `PH-${n}`, text: `${b.kind === 'digraph' ? 'Digraph' : 'Blend'} ${b.letters} — sentence answer: "${b.answer}"` });
  });

  phonicsData.beginningSounds.forEach((s) => {
    n += 1;
    pages.push(phonicsT.soundPositionMatch({ letter: s.letter, position: 'begin', matchWords: s.matchWords, distractorWords: s.distractorWords }));
    answers.push({ id: `PH-${n}`, text: `Beginning Sound ${s.letter.toUpperCase()} — circle: ${s.matchWords.join(', ')}` });
  });

  phonicsData.endingSounds.forEach((s) => {
    n += 1;
    pages.push(phonicsT.soundPositionMatch({ letter: s.letter, position: 'end', matchWords: s.matchWords, distractorWords: s.distractorWords }));
    answers.push({ id: `PH-${n}`, text: `Ending Sound ${s.letter.toUpperCase()} — circle: ${s.matchWords.join(', ')}` });
  });

  return { pages, answers };
}

// ---------------------------------------------------------------
// SIGHT WORDS
// ---------------------------------------------------------------
function buildSight() {
  resetPageCounter('sight');
  const pages = [];
  sightData.words.forEach(([word, sentence]) => {
    pages.push(sightT.sightWordTraceWrite({ word, sentence }));
    const distractors = sightData.distractorPool.filter((w) => w.toLowerCase() !== word.toLowerCase());
    pages.push(sightT.sightWordFindBuild({ word, sentence, distractors }));
  });
  return { pages, answers: [] };
}

// ---------------------------------------------------------------
// GRAMMAR
// ---------------------------------------------------------------
function buildGrammar() {
  resetPageCounter('grammar');
  const pages = [];
  const answers = [];
  let n = 0;

  grammarData.sheets.forEach((sheet) => {
    n += 1;
    if (sheet.type === 'fillBlank') {
      pages.push(grammarT.fillBlankSheet({ topic: sheet.topic, subtitle: sheet.subtitle, instructions: sheet.instructions, bank: sheet.bank, items: sheet.items }));
      answers.push({ id: `GR-${n}`, text: `${sheet.topic} — ${sheet.items.map((it, i) => `${i + 1}) ${it.answer}`).join('  ')}` });
    } else if (sheet.type === 'circleChoice') {
      pages.push(grammarT.circleChoiceSheet({ topic: sheet.topic, subtitle: sheet.subtitle, instructions: sheet.instructions, items: sheet.items }));
      answers.push({ id: `GR-${n}`, text: `${sheet.topic} — ${sheet.items.map((it, i) => `${i + 1}) ${it.answer}`).join('  ')}` });
    } else if (sheet.type === 'sort') {
      const bank = shuffle(sheet.groupAWords.concat(sheet.groupBWords), n * 17 + 3);
      pages.push(grammarT.sortSheet({ topic: sheet.topic, subtitle: sheet.subtitle, instructions: sheet.instructions, bank, groupA: sheet.groupALabel, groupB: sheet.groupBLabel }));
      answers.push({ id: `GR-${n}`, text: `${sheet.topic} — ${sheet.groupALabel}: ${sheet.groupAWords.join(', ')} | ${sheet.groupBLabel}: ${sheet.groupBWords.join(', ')}` });
    } else if (sheet.type === 'identify') {
      pages.push(grammarT.identifySheet({ topic: sheet.topic, subtitle: sheet.subtitle, instructions: sheet.instructions, items: sheet.items }));
      answers.push({ id: `GR-${n}`, text: `${sheet.topic} — ${sheet.items.map((it, i) => `${i + 1}) ${it.answer}`).join('  ')}` });
    }
  });

  return { pages, answers };
}

// ---------------------------------------------------------------
// VOCABULARY
// ---------------------------------------------------------------
function buildVocab() {
  resetPageCounter('vocab');
  const pages = [];
  const answers = [];
  let n = 0;

  vocabData.compoundSheets.forEach((s) => {
    n += 1;
    pages.push(vocabT.compoundWordSheet({ setLabel: s.setLabel, pairs: s.pairs }));
    answers.push({ id: `VO-${n}`, text: `Compound Words ${s.setLabel} — ${s.pairs.map((p) => `${p.a}${p.b}`).join(', ')}` });
  });

  vocabData.synonymSheets.forEach((s) => {
    n += 1;
    pages.push(vocabT.synonymSheet({ setLabel: s.setLabel, pairs: s.pairs, bank: s.bank }));
    answers.push({ id: `VO-${n}`, text: `Synonyms ${s.setLabel} — ${s.pairs.map((p, i) => `${p.a}=${s.bank[i]}`).join(', ')}` });
  });

  vocabData.antonymSheets.forEach((s) => {
    n += 1;
    pages.push(vocabT.antonymSheet({ setLabel: s.setLabel, pairs: s.pairs, bank: s.bank }));
    answers.push({ id: `VO-${n}`, text: `Antonyms ${s.setLabel} — ${s.pairs.map((p, i) => `${p.a}=${s.bank[i]}`).join(', ')}` });
  });

  vocabData.pluralSheets.forEach((s) => {
    n += 1;
    pages.push(vocabT.pluralSheet({ setLabel: s.setLabel, rule: s.rule, words: s.words }));
    answers.push({ id: `VO-${n}`, text: `Plurals ${s.setLabel} — ${s.words.map((w, i) => `${w}→${s.answers[i]}`).join(', ')}` });
  });

  vocabData.rhymeSheets.forEach((s) => {
    n += 1;
    pages.push(vocabT.rhymeMatchSheet({ setLabel: s.setLabel, groups: s.groups }));
    answers.push({ id: `VO-${n}`, text: `Rhyming ${s.setLabel} — ${s.groups.map((g) => `${g.words[0]} & ${g.words[1]}`).join(', ')}` });
  });

  return { pages, answers };
}

// ---------------------------------------------------------------
// WRITING
// ---------------------------------------------------------------
function buildWriting() {
  resetPageCounter('writing');
  const pages = [];

  writingData.sentenceBuilderSheets.forEach((s) => {
    pages.push(writingT.sentenceBuilderSheet({ setLabel: s.setLabel, bank: s.bank, prompts: s.prompts }));
  });
  writingData.writingPrompts.forEach((p) => {
    pages.push(writingT.writingPromptSheet({ prompt: p.prompt, starter: p.starter }));
  });
  writingData.handwritingSentences.forEach((s) => {
    pages.push(writingT.handwritingSheet({ sentence: s }));
  });

  return { pages, answers: [] };
}

// ---------------------------------------------------------------
// READING COMPREHENSION
// ---------------------------------------------------------------
function buildReading() {
  resetPageCounter('reading');
  const pages = [];
  const answers = [];
  let n = 0;

  readingData.passages.forEach((p) => {
    n += 1;
    pages.push(readingT.mainIdeaSheet({ title: p.title, passage: p.passage, question: p.mainIdea.question, choices: p.mainIdea.choices, answerIndex: p.mainIdea.answerIndex }));
    answers.push({ id: `RC-${n}a`, text: `Main Idea: ${p.title} — ${LETTERS[p.mainIdea.answerIndex]}) ${p.mainIdea.choices[p.mainIdea.answerIndex]}` });

    pages.push(readingT.detailMCSheet({ title: p.title, passage: p.passage, questions: p.detail }));
    answers.push({ id: `RC-${n}b`, text: `Story Details: ${p.title} — ${p.detail.map((q, i) => `${i + 1}) ${LETTERS[q.answerIndex]}) ${q.choices[q.answerIndex]}`).join('  ')}` });

    pages.push(readingT.fiveWSheet({ title: p.title, passage: p.passage }));
    answers.push({ id: `RC-${n}c`, text: `5 W's: ${p.title} — Who: ${p.fiveWs.who} | What: ${p.fiveWs.what} | When: ${p.fiveWs.when} | Where: ${p.fiveWs.where} | Why: ${p.fiveWs.why}` });

    if (p.inference) {
      pages.push(readingT.inferenceSheet({ title: p.title, passage: p.passage, question: p.inference.question, hint: p.inference.hint }));
      answers.push({ id: `RC-${n}d`, text: `Inference: ${p.title} — Sample answer: ${p.inference.expected}` });
    }
    if (p.sequencing) {
      pages.push(readingT.sequencingSheet({ title: p.title, passage: p.passage, events: p.sequencing }));
      answers.push({ id: `RC-${n}d`, text: `Sequencing: ${p.title} — Order: ${p.sequencing.map((e, i) => `${i + 1}) ${e}`).join('  ')}` });
    }
  });

  return { pages, answers };
}

// ---------------------------------------------------------------
// ASSEMBLE
// ---------------------------------------------------------------
function writeDoc(filename, title, pages) {
  fs.writeFileSync(path.join(OUT_DIR, filename), documentHtml(title, pages), 'utf8');
}

function main() {
  const sections = [
    { key: 'phonics', label: 'Phonics', slug: 'phonics', build: buildPhonics },
    { key: 'sight', label: 'Sight Words', slug: 'sight-words', build: buildSight },
    { key: 'grammar', label: 'Grammar', slug: 'grammar', build: buildGrammar },
    { key: 'reading', label: 'Reading Comprehension', slug: 'reading-comprehension', build: buildReading },
    { key: 'vocab', label: 'Vocabulary & Word Skills', slug: 'vocabulary', build: buildVocab },
    { key: 'writing', label: 'Writing', slug: 'writing', build: buildWriting },
  ];

  const built = sections.map((s) => ({ ...s, result: s.build() }));

  let totalPages = 0;
  built.forEach((s) => {
    totalPages += s.result.pages.length;
    writeDoc(`${s.slug}.html`, `${CATEGORIES[s.key].label} — ${PRODUCT_TITLE}`, s.result.pages);
    console.log(`${s.label}: ${s.result.pages.length} worksheet pages, ${s.result.answers.length} answer-key entries`);
  });

  // Answer key booklet (grouped by category, skip categories with no answers)
  resetPageCounter('answers');
  const answerPages = [];
  built.forEach((s) => {
    if (s.result.answers.length) {
      answerPages.push(dividerPage({ label: `${s.label} — Answer Key`, color: CATEGORIES.answers.color, bg: CATEGORIES.answers.bg, index: 1, total: 1 }));
      answerPages.push(...answerKeyPages({ sectionTitle: s.label, entries: s.result.answers }));
    }
  });
  writeDoc('answer-key.html', `Answer Key — ${PRODUCT_TITLE}`, answerPages);
  console.log(`Answer Key: ${answerPages.length} pages`);

  // Certificate of completion (standalone + folded into the master doc)
  const certificate = certificatePage();
  writeDoc('certificate.html', `Certificate of Completion — ${PRODUCT_TITLE}`, [certificate]);
  console.log('Certificate of Completion: 1 page');

  // Cover + TOC
  const tocSections = built.map((s) => ({ label: s.label, color: CATEGORIES[s.key].color, count: s.result.pages.length }));
  tocSections.push({ label: 'Answer Key', color: CATEGORIES.answers.color, count: answerPages.length });
  tocSections.push({ label: 'Certificate of Completion', color: CATEGORIES.phonics.color, count: 1 });

  const cover = coverPage({
    title: PRODUCT_TITLE,
    subtitle: 'Phonics · Sight Words · Grammar · Reading Comprehension · Vocabulary · Writing',
    pageCount: totalPages,
    categories: sections.map((s) => s.label),
  });
  const toc = tocPage({ sections: tocSections, note: "Ziggy and Twinkle split this mission into six skill-building sections, plus a full answer key and a certificate for the end. Print the whole book, or just the missions you need." });

  // Master document: cover, toc, then each section (with a divider) in order, then answer key, then certificate
  resetPageCounter('master');
  const masterPages = [cover, toc];
  built.forEach((s, i) => {
    masterPages.push(dividerPage({ label: s.label, color: CATEGORIES[s.key].color, bg: CATEGORIES[s.key].bg, index: i + 1, total: built.length }));
    masterPages.push(...s.result.pages);
  });
  masterPages.push(...answerPages);
  masterPages.push(certificate);
  writeDoc('00-master.html', PRODUCT_TITLE, masterPages);

  console.log(`\nTOTAL worksheet pages: ${totalPages}`);
  console.log(`TOTAL document pages (incl. cover/TOC/dividers/answer key/certificate): ${masterPages.length}`);
}

main();
