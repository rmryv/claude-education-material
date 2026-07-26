'use strict';

// ---- Vowel sound hunts (short + long) ----
// each word: [text, isMatch]
const vowelHunts = [
  { vowelLabel: 'Short A', soundExample: 'cat', words: [
    ['cat', 1], ['hat', 1], ['map', 1], ['can', 1], ['bag', 1], ['ran', 1],
    ['bike', 0], ['cake', 0], ['cone', 0], ['feet', 0], ['sun', 0], ['bug', 0],
  ] },
  { vowelLabel: 'Short E', soundExample: 'bed', words: [
    ['bed', 1], ['net', 1], ['ten', 1], ['leg', 1], ['hen', 1], ['web', 1],
    ['cake', 0], ['rain', 0], ['bike', 0], ['road', 0], ['cute', 0], ['boat', 0],
  ] },
  { vowelLabel: 'Short I', soundExample: 'pig', words: [
    ['pig', 1], ['six', 1], ['lid', 1], ['win', 1], ['fish', 1], ['pin', 1],
    ['cake', 0], ['rose', 0], ['cube', 0], ['seed', 0], ['boat', 0], ['gum', 0],
  ] },
  { vowelLabel: 'Short O', soundExample: 'dog', words: [
    ['dog', 1], ['box', 1], ['mop', 1], ['hot', 1], ['job', 1], ['fox', 1],
    ['kite', 0], ['tube', 0], ['rain', 0], ['cheese', 0], ['leaf', 0], ['gum', 0],
  ] },
  { vowelLabel: 'Short U', soundExample: 'sun', words: [
    ['sun', 1], ['cup', 1], ['bug', 1], ['mud', 1], ['run', 1], ['tub', 1],
    ['cake', 0], ['cone', 0], ['line', 0], ['rose', 0], ['seal', 0], ['goat', 0],
  ] },
  { vowelLabel: 'Long A', soundExample: 'cake', words: [
    ['cake', 1], ['rain', 1], ['day', 1], ['gate', 1], ['tail', 1], ['play', 1],
    ['cat', 0], ['hen', 0], ['dog', 0], ['sit', 0], ['bug', 0], ['map', 0],
  ] },
  { vowelLabel: 'Long E', soundExample: 'tree', words: [
    ['tree', 1], ['seed', 1], ['bee', 1], ['leaf', 1], ['feet', 1], ['queen', 1],
    ['cat', 0], ['hot', 0], ['run', 0], ['bag', 0], ['fox', 0], ['pig', 0],
  ] },
  { vowelLabel: 'Long I', soundExample: 'kite', words: [
    ['kite', 1], ['bike', 1], ['pie', 1], ['tie', 1], ['night', 1], ['light', 1],
    ['hen', 0], ['dog', 0], ['cup', 0], ['bed', 0], ['sun', 0], ['mop', 0],
  ] },
  { vowelLabel: 'Long O', soundExample: 'boat', words: [
    ['boat', 1], ['rope', 1], ['snow', 1], ['road', 1], ['nose', 1], ['coat', 1],
    ['cat', 0], ['bug', 0], ['pig', 0], ['hen', 0], ['fan', 0], ['jet', 0],
  ] },
  { vowelLabel: 'Long U', soundExample: 'cube', words: [
    ['cube', 1], ['mule', 1], ['tune', 1], ['blue', 1], ['glue', 1], ['fruit', 1],
    ['dog', 0], ['bed', 0], ['pin', 0], ['cup', 0], ['hat', 0], ['box', 0],
  ] },
];

// ---- Word families ----
const wordFamilies = [
  { family: 'at', beginnings: ['c', 'h', 'm', 'b', 's', 'f'], words: ['cat', 'hat', 'mat', 'bat', 'sat', 'fat'] },
  { family: 'an', beginnings: ['c', 'm', 'p', 'f', 'r', 'v'], words: ['can', 'man', 'pan', 'fan', 'ran', 'van'] },
  { family: 'ap', beginnings: ['c', 'm', 'n', 't', 'l', 'g'], words: ['cap', 'map', 'nap', 'tap', 'lap', 'gap'] },
  { family: 'ig', beginnings: ['b', 'd', 'f', 'p', 'w', 'j'], words: ['big', 'dig', 'fig', 'pig', 'wig', 'jig'] },
  { family: 'in', beginnings: ['p', 'w', 'b', 'f', 't', 'ch'], words: ['pin', 'win', 'bin', 'fin', 'tin', 'chin'] },
  { family: 'ot', beginnings: ['h', 'p', 'd', 'c', 'n', 'l'], words: ['hot', 'pot', 'dot', 'cot', 'not', 'lot'] },
  { family: 'op', beginnings: ['h', 'm', 'p', 't', 'c', 'st'], words: ['hop', 'mop', 'pop', 'top', 'cop', 'stop'] },
  { family: 'ug', beginnings: ['b', 'h', 'j', 'm', 'r', 't'], words: ['bug', 'hug', 'jug', 'mug', 'rug', 'tug'] },
  { family: 'et', beginnings: ['b', 'g', 'j', 'n', 'p', 'w'], words: ['bet', 'get', 'jet', 'net', 'pet', 'wet'] },
  { family: 'ell', beginnings: ['b', 't', 's', 'sh', 'sm', 'w'], words: ['bell', 'tell', 'sell', 'shell', 'smell', 'well'] },
];

// ---- Blends & Digraphs ----
const blendsDigraphs = [
  { letters: 'bl', kind: 'blend', words: ['black', 'blue', 'block', 'blow', 'blend', 'blanket'], sentenceText: 'I like to __BLANK__ bubbles.', answer: 'blow' },
  { letters: 'cl', kind: 'blend', words: ['clap', 'class', 'clock', 'climb', 'cloud', 'clean'], sentenceText: 'Please __BLANK__ your hands.', answer: 'clap' },
  { letters: 'fl', kind: 'blend', words: ['flag', 'flat', 'flip', 'fly', 'float', 'flower'], sentenceText: 'Birds can __BLANK__ in the sky.', answer: 'fly' },
  { letters: 'gl', kind: 'blend', words: ['glad', 'glass', 'glow', 'glue', 'globe', 'glitter'], sentenceText: 'I feel very __BLANK__ today.', answer: 'glad' },
  { letters: 'pl', kind: 'blend', words: ['plan', 'plant', 'play', 'plate', 'plum', 'plus'], sentenceText: "Let's __BLANK__ a game.", answer: 'play' },
  { letters: 'sl', kind: 'blend', words: ['slide', 'sled', 'slow', 'sleep', 'slip', 'slap'], sentenceText: 'I like to go down the __BLANK__.', answer: 'slide' },
  { letters: 'br', kind: 'blend', words: ['brush', 'bread', 'brown', 'bring', 'brave', 'branch'], sentenceText: 'Please __BLANK__ your teeth.', answer: 'brush' },
  { letters: 'cr', kind: 'blend', words: ['crab', 'crayon', 'cry', 'crown', 'cross', 'crack'], sentenceText: 'A __BLANK__ lives at the beach.', answer: 'crab' },
  { letters: 'dr', kind: 'blend', words: ['drum', 'dress', 'drop', 'draw', 'dream', 'drive'], sentenceText: 'I like to __BLANK__ pictures.', answer: 'draw' },
  { letters: 'gr', kind: 'blend', words: ['green', 'grape', 'grow', 'grin', 'grass', 'ground'], sentenceText: 'The __BLANK__ is soft under my feet.', answer: 'grass' },
  { letters: 'sh', kind: 'digraph', words: ['ship', 'shell', 'shoe', 'fish', 'wish', 'shop'], sentenceText: 'I saw a __BLANK__ swim in the sea.', answer: 'fish' },
  { letters: 'ch', kind: 'digraph', words: ['chip', 'chair', 'cheese', 'church', 'chin', 'lunch'], sentenceText: 'Please sit in the __BLANK__.', answer: 'chair' },
  { letters: 'th', kind: 'digraph', words: ['thin', 'thumb', 'think', 'bath', 'teeth', 'math'], sentenceText: 'I brush my __BLANK__ every day.', answer: 'teeth' },
  { letters: 'wh', kind: 'digraph', words: ['whale', 'wheel', 'white', 'when', 'why', 'whisk'], sentenceText: 'A __BLANK__ is a huge ocean animal.', answer: 'whale' },
  { letters: 'ck', kind: 'digraph', words: ['duck', 'rock', 'sock', 'clock', 'black', 'truck'], sentenceText: 'Tick tock says the __BLANK__.', answer: 'clock' },
];

// ---- Beginning sounds ----
const beginningSounds = [
  { letter: 'b', matchWords: ['bat', 'ball', 'bear', 'bike', 'bed', 'box'], distractorWords: ['cat', 'dog', 'fish', 'pig', 'sun', 'hat'] },
  { letter: 'm', matchWords: ['map', 'moon', 'mouse', 'milk', 'mud', 'mop'], distractorWords: ['fan', 'girl', 'red', 'top', 'leg', 'pen'] },
  { letter: 's', matchWords: ['sun', 'sock', 'seal', 'sand', 'sing', 'six'], distractorWords: ['bed', 'cup', 'dog', 'rain', 'jam', 'fox'] },
  { letter: 't', matchWords: ['top', 'ten', 'tiger', 'tape', 'tent', 'toy'], distractorWords: ['cow', 'bug', 'hen', 'mop', 'rug', 'fig'] },
  { letter: 'p', matchWords: ['pig', 'pen', 'pot', 'pizza', 'park', 'pony'], distractorWords: ['cat', 'box', 'sun', 'ten', 'dog', 'net'] },
  { letter: 'g', matchWords: ['goat', 'girl', 'gum', 'gate', 'game', 'goose'], distractorWords: ['hen', 'map', 'tub', 'fox', 'cap', 'bed'] },
  { letter: 'f', matchWords: ['fish', 'fan', 'frog', 'farm', 'fork', 'fox'], distractorWords: ['bat', 'map', 'sun', 'ten', 'dog', 'pig'] },
  { letter: 'l', matchWords: ['lion', 'leaf', 'lamp', 'log', 'lime', 'lid'], distractorWords: ['cat', 'fox', 'ten', 'map', 'sun', 'bug'] },
];

// ---- Ending sounds ----
const endingSounds = [
  { letter: 't', matchWords: ['cat', 'hat', 'bat', 'mat', 'sit', 'not'], distractorWords: ['dog', 'sun', 'map', 'pin', 'bed', 'cup'] },
  { letter: 'n', matchWords: ['sun', 'pin', 'fan', 'run', 'ten', 'pan'], distractorWords: ['cat', 'dog', 'bed', 'cup', 'hop', 'mud'] },
  { letter: 'g', matchWords: ['dog', 'bag', 'leg', 'bug', 'pig', 'rug'], distractorWords: ['cat', 'sun', 'pen', 'hat', 'ten', 'mop'] },
  { letter: 'p', matchWords: ['cup', 'top', 'map', 'hop', 'lip', 'cap'], distractorWords: ['dog', 'sun', 'ten', 'bed', 'pig', 'bag'] },
  { letter: 'd', matchWords: ['bed', 'red', 'mud', 'sad', 'lid', 'sled'], distractorWords: ['cat', 'sun', 'top', 'pig', 'fan', 'cup'] },
  { letter: 'm', matchWords: ['gum', 'ham', 'jam', 'swim', 'drum', 'dim'], distractorWords: ['cat', 'dog', 'top', 'pin', 'bed', 'leg'] },
  { letter: 'k', matchWords: ['duck', 'sock', 'rock', 'pack', 'lock', 'truck'], distractorWords: ['sun', 'bed', 'map', 'fan', 'pig', 'hen'] },
];

module.exports = { vowelHunts, wordFamilies, blendsDigraphs, beginningSounds, endingSounds };
