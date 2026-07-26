'use strict';

const sentenceBuilderSheets = [
  { setLabel: 'Animals', bank: ['dog', 'cat', 'bird', 'fish', 'run', 'jump', 'fly', 'swim'],
    prompts: ["Write a sentence using the word 'dog'.", "Write a sentence using the word 'jump'.", "Write a sentence using the word 'bird'.", "Write a sentence using the word 'swim'."] },
  { setLabel: 'My Family', bank: ['mom', 'dad', 'sister', 'brother', 'love', 'help', 'hug', 'cook'],
    prompts: ["Write a sentence using the word 'mom'.", "Write a sentence using the word 'help'.", "Write a sentence using the word 'brother'.", "Write a sentence using the word 'hug'."] },
  { setLabel: 'Weather', bank: ['sunny', 'rainy', 'snowy', 'windy', 'cloud', 'umbrella', 'cold', 'warm'],
    prompts: ["Write a sentence using the word 'sunny'.", "Write a sentence using the word 'umbrella'.", "Write a sentence using the word 'windy'.", "Write a sentence using the word 'cold'."] },
  { setLabel: 'School', bank: ['teacher', 'book', 'pencil', 'desk', 'learn', 'read', 'write', 'friend'],
    prompts: ["Write a sentence using the word 'teacher'.", "Write a sentence using the word 'read'.", "Write a sentence using the word 'friend'.", "Write a sentence using the word 'pencil'."] },
  { setLabel: 'Food', bank: ['apple', 'bread', 'milk', 'soup', 'eat', 'drink', 'yummy', 'share'],
    prompts: ["Write a sentence using the word 'apple'.", "Write a sentence using the word 'share'.", "Write a sentence using the word 'yummy'.", "Write a sentence using the word 'drink'."] },
  { setLabel: 'Seasons', bank: ['spring', 'summer', 'fall', 'winter', 'leaves', 'snow', 'flowers', 'sun'],
    prompts: ["Write a sentence using the word 'winter'.", "Write a sentence using the word 'flowers'.", "Write a sentence using the word 'leaves'.", "Write a sentence using the word 'summer'."] },
  { setLabel: 'Feelings', bank: ['happy', 'sad', 'excited', 'proud', 'scared', 'silly', 'calm', 'brave'],
    prompts: ["Write a sentence using the word 'happy'.", "Write a sentence using the word 'brave'.", "Write a sentence using the word 'excited'.", "Write a sentence using the word 'silly'."] },
  { setLabel: 'Places', bank: ['park', 'beach', 'farm', 'zoo', 'library', 'store', 'home', 'school'],
    prompts: ["Write a sentence using the word 'park'.", "Write a sentence using the word 'zoo'.", "Write a sentence using the word 'library'.", "Write a sentence using the word 'home'."] },
];

const writingPrompts = [
  { prompt: 'Write about your favorite animal. What does it look like? What does it do?', starter: 'My favorite animal is' },
  { prompt: 'Write about a fun day with your family.', starter: 'One fun day, my family' },
  { prompt: 'If you could have any superpower, what would it be? Why?', starter: 'If I had a superpower, I would' },
  { prompt: 'Write about your best friend. What do you like to do together?', starter: 'My best friend is' },
  { prompt: 'Describe your favorite season. What do you like about it?', starter: 'My favorite season is' },
  { prompt: 'Write about a time you helped someone.', starter: 'One time, I helped' },
  { prompt: 'If you found a magic key, what door would you open?', starter: 'If I found a magic key, I would' },
  { prompt: 'Write about your favorite food and why you like it.', starter: 'My favorite food is' },
  { prompt: 'Write about what you want to be when you grow up.', starter: 'When I grow up, I want to be' },
  { prompt: 'Write about your favorite place to visit.', starter: 'My favorite place is' },
];

const handwritingSentences = [
  'The quick fox jumps over the lazy dog.',
  'I can read a big book by myself.',
  'My family likes to play in the park.',
  'The sun is shining and the sky is blue.',
  'We plant seeds and watch them grow.',
  'A kind friend always helps you smile.',
  'Every day I learn something new at school.',
];

module.exports = { sentenceBuilderSheets, writingPrompts, handwritingSentences };
