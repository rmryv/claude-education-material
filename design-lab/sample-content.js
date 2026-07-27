'use strict';

/*
 * Shared, real content used identically across every title-page and
 * recipe-layout concept in this design-lab, so only the LAYOUT/TYPE varies
 * between comparisons — never the words.
 */

const book = {
  title: 'The One-Appliance Kitchen',
  subtitle: 'Air Fryer Recipes',
  author: 'Abhishek Pandey',
  tagline: 'Real food, one appliance, zero fuss',
  series: 'Hostel Rasoi',
};

const recipe = {
  id: 'air-fryer-paneer-tikka',
  title: 'Air Fryer Paneer Tikka',
  mealType: 'snack',
  description:
    'Smoky, spiced paneer cubes air-fried to a light char — the tandoor flavour without the tandoor, the deep-fryer results without the deep-fryer.',
  servings: 2,
  prepTimeMinutes: 15,
  cookTimeMinutes: 12,
  totalTimeMinutes: 27,
  difficulty: 'Medium',
  veg: true,
  equipment: ['air-fryer'],
  tags: ['snack', 'paneer', 'air-fryer', 'protein'],
  whyItWorks:
    'Air-frying gives that charred, tandoori-style edge with almost no oil and no stovetop mess — just a basket, a shake halfway, and twelve minutes.',
  cutPrepTimeTip:
    'Cube the paneer and mix the marinade the night before and let it sit in the fridge — the tikka goes straight from fridge to basket the next day, no prep at all at cooking time.',
  ingredients: [
    { item: 'paneer', quantity: '200g, cubed' },
    { item: 'thick curd (yogurt)', quantity: '3 tbsp' },
    { item: 'capsicum', quantity: '1/2, cubed' },
    { item: 'onion', quantity: '1/2, cubed, petals separated' },
    { item: 'ginger-garlic paste', quantity: '1/2 tsp' },
    { item: 'red chilli powder', quantity: '1/2 tsp' },
    { item: 'turmeric powder', quantity: '1/4 tsp' },
    { item: 'garam masala', quantity: '1/4 tsp' },
    { item: 'oil', quantity: '1 tsp' },
    { item: 'salt', quantity: 'to taste' },
    { item: 'lemon juice', quantity: '1/2 tsp' },
  ],
  steps: [
    'Mix curd, ginger-garlic paste, chilli powder, turmeric, garam masala, oil, salt and lemon juice into a smooth marinade.',
    'Add paneer, capsicum and onion; toss to coat and rest 15 minutes.',
    'Arrange in the air fryer basket in a single layer, leaving small gaps for air to circulate.',
    'Air-fry at 180°C for 10-12 minutes, shaking halfway, until the edges are lightly charred.',
    'Serve hot with a squeeze of lemon and sliced onion on the side.',
  ],
  healthyNotes: [
    'A fraction of the oil deep-frying would need, with the same charred finish.',
    'Paneer and curd both bring protein and calcium to a snack that usually skips both.',
  ],
  practicalTips: [
    'No skewers needed — loose cubes in the basket cook just as evenly, just shake halfway.',
    'No air fryer? Pan-sear the marinated cubes on a hot, lightly oiled tawa instead.',
  ],
  variations: ['Swap paneer for parboiled potato cubes for an Air Fryer Aloo Tikka version.'],
  illustration: { motif: 'air-fryer', accent: '#c97a00' },
};

module.exports = { book, recipe };
