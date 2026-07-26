'use strict';

const compoundSheets = [
  { setLabel: 'Set 1', pairs: [ { a: 'sun', b: 'flower' }, { a: 'rain', b: 'bow' }, { a: 'snow', b: 'man' }, { a: 'cup', b: 'cake' }, { a: 'back', b: 'pack' }, { a: 'foot', b: 'ball' } ] },
  { setLabel: 'Set 2', pairs: [ { a: 'butter', b: 'fly' }, { a: 'star', b: 'fish' }, { a: 'house', b: 'boat' }, { a: 'air', b: 'plane' }, { a: 'bed', b: 'room' }, { a: 'pop', b: 'corn' } ] },
  { setLabel: 'Set 3', pairs: [ { a: 'fire', b: 'fly' }, { a: 'rain', b: 'coat' }, { a: 'tooth', b: 'brush' }, { a: 'base', b: 'ball' }, { a: 'day', b: 'light' }, { a: 'moon', b: 'light' } ] },
  { setLabel: 'Set 4', pairs: [ { a: 'side', b: 'walk' }, { a: 'out', b: 'side' }, { a: 'in', b: 'side' }, { a: 'some', b: 'thing' }, { a: 'every', b: 'one' }, { a: 'birth', b: 'day' } ] },
  { setLabel: 'Set 5', pairs: [ { a: 'news', b: 'paper' }, { a: 'class', b: 'room' }, { a: 'play', b: 'ground' }, { a: 'note', b: 'book' }, { a: 'book', b: 'shelf' }, { a: 'cow', b: 'boy' } ] },
  { setLabel: 'Set 6', pairs: [ { a: 'pan', b: 'cake' }, { a: 'jelly', b: 'fish' }, { a: 'sand', b: 'box' }, { a: 'water', b: 'melon' }, { a: 'grand', b: 'father' }, { a: 'home', b: 'work' } ] },
];

const synonymSheets = [
  { setLabel: 'Set 1', bank: ['glad', 'large', 'little', 'quick', 'unhappy', 'beautiful'], pairs: [ { a: 'happy' }, { a: 'big' }, { a: 'small' }, { a: 'fast' }, { a: 'sad' }, { a: 'pretty' } ] },
  { setLabel: 'Set 2', bank: ['yell', 'leap', 'see', 'speak', 'clever', 'sleepy'], pairs: [ { a: 'shout' }, { a: 'jump' }, { a: 'look' }, { a: 'talk' }, { a: 'smart' }, { a: 'tired' } ] },
  { setLabel: 'Set 3', bank: ['chilly', 'warm', 'start', 'finish', 'silly', 'afraid'], pairs: [ { a: 'cold' }, { a: 'hot' }, { a: 'begin' }, { a: 'end' }, { a: 'funny' }, { a: 'scared' } ] },
  { setLabel: 'Set 4', bank: ['present', 'street', 'sofa', 'child', 'tale', 'garbage'], pairs: [ { a: 'gift' }, { a: 'road' }, { a: 'couch' }, { a: 'kid' }, { a: 'story' }, { a: 'trash' } ] },
  { setLabel: 'Set 5', bank: ['mad', 'loud', 'silent', 'simple', 'difficult', 'kind'], pairs: [ { a: 'angry' }, { a: 'noisy' }, { a: 'quiet' }, { a: 'easy' }, { a: 'hard' }, { a: 'nice' } ] },
  { setLabel: 'Set 6', bank: ['hop', 'dash', 'peek', 'joyful', 'huge', 'wet'], pairs: [ { a: 'jump' }, { a: 'run' }, { a: 'look' }, { a: 'happy' }, { a: 'big' }, { a: 'damp' } ] },
];

const antonymSheets = [
  { setLabel: 'Set 1', bank: ['cold', 'small', 'down', 'slow', 'sad', 'night'], pairs: [ { a: 'hot' }, { a: 'big' }, { a: 'up' }, { a: 'fast' }, { a: 'happy' }, { a: 'day' } ] },
  { setLabel: 'Set 2', bank: ['shut', 'dry', 'empty', 'quiet', 'new', 'out'], pairs: [ { a: 'open' }, { a: 'wet' }, { a: 'full' }, { a: 'loud' }, { a: 'old' }, { a: 'in' } ] },
  { setLabel: 'Set 3', bank: ['low', 'light', 'far', 'last', 'after', 'bottom'], pairs: [ { a: 'high' }, { a: 'heavy' }, { a: 'near' }, { a: 'first' }, { a: 'before' }, { a: 'top' } ] },
  { setLabel: 'Set 4', bank: ['sell', 'pull', 'cry', 'lose', 'stop', 'hard'], pairs: [ { a: 'buy' }, { a: 'push' }, { a: 'laugh' }, { a: 'win' }, { a: 'start' }, { a: 'easy' } ] },
  { setLabel: 'Set 5', bank: ['hard', 'dirty', 'thin', 'narrow', 'young', 'awake'], pairs: [ { a: 'soft' }, { a: 'clean' }, { a: 'thick' }, { a: 'wide' }, { a: 'old' }, { a: 'asleep' } ] },
  { setLabel: 'Set 6', bank: ['go', 'late', 'wrong', 'false', 'afraid', 'short'], pairs: [ { a: 'come' }, { a: 'early' }, { a: 'right' }, { a: 'true' }, { a: 'brave' }, { a: 'tall' } ] },
];

const pluralSheets = [
  { setLabel: 'Set 1', rule: 'Add -s to most words.', words: ['cat', 'dog', 'book', 'chair', 'tree', 'car'],
    answers: ['cats', 'dogs', 'books', 'chairs', 'trees', 'cars'] },
  { setLabel: 'Set 2', rule: 'Add -s to most words.', words: ['girl', 'boy', 'pen', 'cup', 'hat', 'bird'],
    answers: ['girls', 'boys', 'pens', 'cups', 'hats', 'birds'] },
  { setLabel: 'Set 3', rule: 'Add -es to words ending in s, x, ch, or sh.', words: ['box', 'bus', 'dish', 'wish', 'fox', 'church'],
    answers: ['boxes', 'buses', 'dishes', 'wishes', 'foxes', 'churches'] },
  { setLabel: 'Set 4', rule: 'Add -es to words ending in s, x, ch, or sh.', words: ['glass', 'brush', 'bench', 'dress', 'class', 'lunch'],
    answers: ['glasses', 'brushes', 'benches', 'dresses', 'classes', 'lunches'] },
  { setLabel: 'Set 5', rule: 'Change y to i and add -es (after a consonant).', words: ['baby', 'puppy', 'candy', 'bunny', 'city', 'party'],
    answers: ['babies', 'puppies', 'candies', 'bunnies', 'cities', 'parties'] },
  { setLabel: 'Set 6', rule: 'Mixed practice — add -s or -es.', words: ['house', 'peach', 'table', 'watch', 'plate', 'bush'],
    answers: ['houses', 'peaches', 'tables', 'watches', 'plates', 'bushes'] },
];

const rhymeSheets = [
  { setLabel: 'Set 1', groups: [ { words: ['cat', 'bat', 'dog'] }, { words: ['sun', 'cup', 'run'] }, { words: ['big', 'dig', 'cat'] }, { words: ['red', 'bed', 'cup'] } ] },
  { setLabel: 'Set 2', groups: [ { words: ['hen', 'ten', 'cow'] }, { words: ['pig', 'wig', 'sun'] }, { words: ['box', 'fox', 'cat'] }, { words: ['net', 'jet', 'dog'] } ] },
  { setLabel: 'Set 3', groups: [ { words: ['cake', 'rake', 'ball'] }, { words: ['tree', 'bee', 'sun'] }, { words: ['kite', 'bike', 'cup'] }, { words: ['boat', 'coat', 'dog'] } ] },
  { setLabel: 'Set 4', groups: [ { words: ['frog', 'log', 'cat'] }, { words: ['star', 'car', 'sun'] }, { words: ['moon', 'spoon', 'dog'] }, { words: ['rain', 'train', 'cup'] } ] },
  { setLabel: 'Set 5', groups: [ { words: ['duck', 'truck', 'cat'] }, { words: ['snake', 'cake', 'dog'] }, { words: ['mouse', 'house', 'sun'] }, { words: ['chair', 'bear', 'cup'] } ] },
  { setLabel: 'Set 6', groups: [ { words: ['wall', 'ball', 'sun'] }, { words: ['king', 'ring', 'dog'] }, { words: ['nose', 'rose', 'cup'] }, { words: ['goat', 'coat', 'cat'] } ] },
  { setLabel: 'Set 7', groups: [ { words: ['light', 'night', 'dog'] }, { words: ['snail', 'tail', 'cup'] }, { words: ['clock', 'rock', 'sun'] }, { words: ['shell', 'bell', 'cat'] } ] },
];

module.exports = { compoundSheets, synonymSheets, antonymSheets, pluralSheets, rhymeSheets };
