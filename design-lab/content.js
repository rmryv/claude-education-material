'use strict';

// Theme-agnostic content for the 4-page comparison test suite.
// The same data is rendered through all 5 visual identities.

const cover = {
  levelLabel: 'Level 1 · Ages 4–5',
  subtitle: 'Letters · Numbers · World Around Us · Thinking Skills',
  bullets: ['150+ Activities', 'Big Write-In Pages', 'Sticker-Ready Fun'],
};

const letters = {
  pageTitle: 'Letters & Sounds',
  letterUpper: 'A',
  letterLower: 'a',
  traceWord: 'APPLE',
  instruction: 'Trace the letter. Then circle every picture that starts with the letter A.',
  cards: [
    { icon: 'apple', match: true },
    { icon: 'ball', match: false },
    { icon: 'sun', match: false },
    { icon: 'apple', match: true },
    { icon: 'fish', match: false },
    { icon: 'apple', match: true },
  ],
};

const counting = {
  pageTitle: 'Count & Match',
  instruction: 'Count the stars in each row. Circle the correct number.',
  rows: [
    { count: 2, choices: [1, 2, 3] },
    { count: 4, choices: [3, 4, 5] },
    { count: 5, choices: [4, 5, 6] },
  ],
};

const world = {
  pageTitle: 'World Around Us',
  instruction1: 'Circle the one that is different in each row.',
  oddRows: [
    { icons: ['ball', 'ball', 'tree', 'ball'] },
  ],
  instruction2: 'Circle the BIGGER apple in each pair.',
  sizeRows: [
    { small: 'apple', bigIndex: 1 },
  ],
};

module.exports = { cover, letters, counting, world };
