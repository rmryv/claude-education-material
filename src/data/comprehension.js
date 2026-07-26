'use strict';

// 18 original short passages for 1st-grade reading comprehension.
// Each has: title, passage (array of sentences), mainIdea, detail (2 Qs),
// fiveWs, and either inference OR sequencing.

const passages = [
  { title: 'The Lost Kitten',
    passage: ['Mia saw a kitten crying by the fence.', 'The kitten had no collar and looked hungry.', 'Mia gave the kitten some milk and wrapped it in a warm towel.', "Mia's mom said they could keep it.", 'Mia named the kitten Snowball.'],
    mainIdea: { question: 'What is this story mostly about?', choices: ['A girl who finds and helps a hungry kitten', 'A girl who loses her pet cat', 'A trip to the pet store', 'A snowstorm in winter'], answerIndex: 0 },
    detail: [
      { question: 'What did Mia give the kitten?', choices: ['Milk', 'Bread', 'Juice', 'Cheese'], answerIndex: 0 },
      { question: 'What did Mia name the kitten?', choices: ['Fluffy', 'Whiskers', 'Snowball', 'Tiger'], answerIndex: 2 },
    ],
    fiveWs: { who: 'Mia and a kitten', what: 'Mia finds and takes care of a hungry kitten', when: 'One day', where: 'By the fence at Mia\'s house', why: 'The kitten was hungry and needed a home' },
    inference: { question: 'Why do you think the kitten was crying?', hint: 'Think about how the kitten looked and what it needed.', expected: 'Because it was hungry, alone, and had no home' } },

  { title: 'Field Day Fun',
    passage: ['Our school had Field Day on Friday.', 'First, we did the sack race.', 'Next, we played tug-of-war.', 'Then we had a water balloon toss.', 'Finally, everyone ate popsicles in the shade.'],
    mainIdea: { question: 'What is this story mostly about?', choices: ['A fun day of games at school', 'A rainy day indoors', 'A school test', 'A birthday party'], answerIndex: 0 },
    detail: [
      { question: 'What day was Field Day?', choices: ['Monday', 'Wednesday', 'Friday', 'Sunday'], answerIndex: 2 },
      { question: 'What did they eat at the end?', choices: ['Cake', 'Popsicles', 'Pizza', 'Cookies'], answerIndex: 1 },
    ],
    fiveWs: { who: 'The whole school', what: 'Field Day games', when: 'Friday', where: 'At school', why: 'To have fun together' },
    sequencing: ['They did the sack race.', 'They played tug-of-war.', 'They had a water balloon toss.', 'They ate popsicles in the shade.'] },

  { title: 'The Little Seed',
    passage: ['Ben planted a tiny seed in the dirt.', 'He watered it every day.', 'Soon, a small green sprout popped up.', 'The sprout grew taller and taller.', 'One sunny day, a bright yellow flower bloomed.'],
    mainIdea: { question: 'What is this story mostly about?', choices: ['A seed that grows into a flower', 'A boy who digs a hole', 'A rainy garden', 'A flower shop'], answerIndex: 0 },
    detail: [
      { question: 'What color was the flower?', choices: ['Red', 'Yellow', 'Blue', 'Purple'], answerIndex: 1 },
      { question: 'Who planted the seed?', choices: ['Ben', 'Grandma', 'Mia', 'The teacher'], answerIndex: 0 },
    ],
    fiveWs: { who: 'Ben', what: 'Planted a seed that grew into a flower', when: 'Over many days', where: 'In the dirt / garden', why: 'He wanted to grow a flower' },
    sequencing: ['Ben planted a tiny seed.', 'He watered it every day.', 'A green sprout popped up.', 'A yellow flower bloomed.'] },

  { title: 'A Rainy Day Surprise',
    passage: ['It rained all morning, so Sam could not play outside.', 'He felt a little sad.', 'Then Dad pulled out a big box of blocks.', 'They built a tall castle together.', 'Sam laughed and forgot all about the rain.'],
    mainIdea: { question: 'What is this story mostly about?', choices: ['Turning a rainy day into fun indoors', 'A trip to the beach', 'Building a real castle', 'A thunderstorm'], answerIndex: 0 },
    detail: [
      { question: 'What did Sam and Dad build?', choices: ['A fort', 'A castle', 'A tower', 'A boat'], answerIndex: 1 },
      { question: 'Why could Sam not play outside?', choices: ['He was sick', 'It was raining', 'It was too hot', 'It was nighttime'], answerIndex: 1 },
    ],
    fiveWs: { who: 'Sam and Dad', what: 'Built a block castle', when: 'A rainy morning', where: 'Inside their house', why: 'Sam could not play outside' },
    inference: { question: 'How do you think Sam felt at the end of the story?', hint: 'Think about what he was doing and how he reacted.', expected: 'Happy — he forgot about being sad' } },

  { title: 'The New Student',
    passage: ['A new boy named Leo joined our class today.', 'He looked nervous and sat alone at lunch.', 'Ava walked over and sat next to him.', 'She asked him about his favorite games.', 'By the end of lunch, Leo was smiling and laughing.'],
    mainIdea: { question: 'What is this story mostly about?', choices: ['A girl being kind to a new student', 'A boy who moves to a new school', 'A game at recess', 'A classroom pet'], answerIndex: 0 },
    detail: [
      { question: "What is the new student's name?", choices: ['Sam', 'Leo', 'Max', 'Ben'], answerIndex: 1 },
      { question: 'Who sat with Leo at lunch?', choices: ['Ava', 'Mia', 'The teacher', 'No one'], answerIndex: 0 },
    ],
    fiveWs: { who: 'Leo and Ava', what: 'Ava welcomes the new student', when: 'At lunchtime', where: 'At school', why: 'Leo was new and nervous' },
    inference: { question: 'Why do you think Leo looked nervous at first?', hint: 'Think about how it feels to be somewhere new where you do not know anyone.', expected: 'Because it was his first day and he did not know anyone yet' } },

  { title: 'Buzzy the Bee',
    passage: ['Buzzy the bee flew from flower to flower.', 'She collected sweet nectar in her tiny basket.', 'Buzzy carried the nectar back to her hive.', 'Inside the hive, the other bees turned it into honey.', "Buzzy's hard work helped make sweet honey for everyone."],
    mainIdea: { question: 'What is this story mostly about?', choices: ['How a bee helps make honey', 'A bee that gets lost', 'A flower garden', 'A rainy hive'], answerIndex: 0 },
    detail: [
      { question: 'What did Buzzy collect?', choices: ['Pollen dust', 'Nectar', 'Water', 'Leaves'], answerIndex: 1 },
      { question: 'Where did Buzzy take the nectar?', choices: ['Back to the hive', 'To a flower', 'To the garden', 'To a tree'], answerIndex: 0 },
    ],
    fiveWs: { who: 'Buzzy the bee', what: 'Collects nectar to make honey', when: 'During the day', where: 'From flower to flower, then the hive', why: 'To make honey for the other bees' },
    sequencing: ['Buzzy flew from flower to flower.', 'She collected nectar.', 'She carried it back to the hive.', 'The bees turned it into honey.'] },

  { title: 'The Missing Shoe',
    passage: ['Ella could not find her left shoe.', 'She looked under her bed.', 'She looked in the closet.', 'She looked by the front door.', 'Finally, she found it under the kitchen table, right next to the dog.'],
    mainIdea: { question: 'What is this story mostly about?', choices: ['A girl searching for her lost shoe', 'A girl buying new shoes', 'A dog that runs away', 'A messy bedroom'], answerIndex: 0 },
    detail: [
      { question: 'Where did Ella finally find her shoe?', choices: ['Under her bed', 'In the closet', 'Under the kitchen table', 'By the front door'], answerIndex: 2 },
      { question: 'Where did Ella look first?', choices: ['Under her bed', 'The closet', 'The kitchen', 'The front door'], answerIndex: 0 },
    ],
    fiveWs: { who: 'Ella', what: 'Looks for her missing shoe', when: 'One morning', where: 'Around the house', why: 'She could not find her shoe to get ready' },
    inference: { question: 'Who do you think moved the shoe under the table?', hint: 'Think about who was sitting right next to the shoe.', expected: 'Probably the dog' } },

  { title: 'A Trip to the Farm',
    passage: ['Our class visited a farm on Tuesday.', 'We fed corn to the chickens.', 'We watched the farmer milk a cow.', 'We even rode on a hay wagon.', 'Before we left, we each picked a pumpkin to take home.'],
    mainIdea: { question: 'What is this story mostly about?', choices: ['A class field trip to a farm', 'A trip to the zoo', 'Planting a garden', 'A rainy school day'], answerIndex: 0 },
    detail: [
      { question: 'What day did they visit the farm?', choices: ['Monday', 'Tuesday', 'Saturday', 'Sunday'], answerIndex: 1 },
      { question: 'What did they pick before leaving?', choices: ['Apples', 'Flowers', 'A pumpkin', 'Corn'], answerIndex: 2 },
    ],
    fiveWs: { who: 'Our class', what: 'Visited a farm', when: 'Tuesday', where: 'At a farm', why: 'To learn about farm animals and life' },
    sequencing: ['They fed corn to the chickens.', 'They watched the farmer milk a cow.', 'They rode on a hay wagon.', 'They picked a pumpkin.'] },

  { title: 'The Broken Vase',
    passage: ['Max was playing ball inside the house.', "The ball bounced off the wall and hit Mom's vase.", 'The vase fell and broke into pieces.', 'Max felt bad and told Mom the truth right away.', 'Mom was proud that Max was honest.'],
    mainIdea: { question: 'What is this story mostly about?', choices: ['A boy telling the truth after an accident', 'A boy who breaks a toy', 'A game of catch outside', 'Mom cleaning the house'], answerIndex: 0 },
    detail: [
      { question: 'What did the ball hit?', choices: ["Mom's vase", 'A window', 'A lamp', 'A picture frame'], answerIndex: 0 },
      { question: 'What did Max do after it broke?', choices: ['Hid it', 'Told Mom the truth', 'Ran away', 'Cried and left'], answerIndex: 1 },
    ],
    fiveWs: { who: 'Max and Mom', what: 'Max breaks a vase and tells the truth', when: 'While playing ball inside', where: 'At home', why: 'The ball bounced off the wall' },
    inference: { question: 'Why was Mom proud of Max?', hint: 'Think about what Max did after the accident, even though it was hard.', expected: 'Because he was honest and told the truth right away' } },

  { title: 'Snow Day',
    passage: ['Lily woke up and saw snow covering the yard.', 'School was closed for the day!', 'First, she put on her warmest coat and boots.', 'Next, she built a snowman with her brother.', 'Then they made snow angels, and last they drank hot cocoa by the fire.'],
    mainIdea: { question: 'What is this story mostly about?', choices: ['A fun snow day at home', 'A cold walk to school', 'A summer afternoon', 'A birthday party'], answerIndex: 0 },
    detail: [
      { question: 'What did Lily drink at the end?', choices: ['Juice', 'Hot cocoa', 'Milk', 'Water'], answerIndex: 1 },
      { question: 'Who did Lily build a snowman with?', choices: ['Her mom', 'Her friend', 'Her brother', 'Alone'], answerIndex: 2 },
    ],
    fiveWs: { who: 'Lily and her brother', what: 'Play in the snow', when: 'A snow day, school closed', where: 'In their yard, then inside by the fire', why: 'It snowed and school was closed' },
    sequencing: ['Lily put on her coat and boots.', 'She built a snowman.', 'She made snow angels.', 'She drank hot cocoa.'] },

  { title: 'The Tall Tower',
    passage: ['Noah wanted to build the tallest block tower ever.', 'He stacked block after block very carefully.', 'When the tower got very tall, it began to wobble.', 'Noah held his breath.', 'Suddenly, the tower crashed to the floor, and Noah laughed and started building again.'],
    mainIdea: { question: 'What is this story mostly about?', choices: ['A boy building a tower that falls down', 'A boy cleaning his room', 'A trip to the toy store', 'A game of hide and seek'], answerIndex: 0 },
    detail: [
      { question: 'What happened when the tower got tall?', choices: ['It began to wobble', 'It turned colors', 'It disappeared', 'Nothing happened'], answerIndex: 0 },
      { question: 'What did Noah do after it crashed?', choices: ['He cried', 'He gave up', 'He started building again', 'He went outside'], answerIndex: 2 },
    ],
    fiveWs: { who: 'Noah', what: 'Builds a tall block tower that falls', when: 'While playing', where: 'At home', why: 'He wanted to build the tallest tower ever' },
    inference: { question: 'How do you think Noah felt when the tower crashed?', hint: 'Think about what he did right after it fell — did he cry or laugh?', expected: 'He was not too upset — he thought it was funny and stayed positive' } },

  { title: 'The Library Visit',
    passage: ['Every Saturday, Grandpa takes Zoe to the library.', 'First, they return their old books.', 'Next, Zoe picks out three new books.', 'Then they find a cozy corner to read together.', 'Finally, they check out the books and head home.'],
    mainIdea: { question: 'What is this story mostly about?', choices: ['A weekly library trip with Grandpa', 'Zoe learning to read', 'A birthday gift', 'A school library'], answerIndex: 0 },
    detail: [
      { question: 'How many books does Zoe pick?', choices: ['One', 'Two', 'Three', 'Five'], answerIndex: 2 },
      { question: 'What day do they go to the library?', choices: ['Monday', 'Saturday', 'Sunday', 'Friday'], answerIndex: 1 },
    ],
    fiveWs: { who: 'Zoe and Grandpa', what: 'Visit the library together', when: 'Every Saturday', where: 'At the library', why: 'To return and borrow books' },
    sequencing: ['They return their old books.', 'Zoe picks three new books.', 'They read together in a corner.', 'They check out the books.'] },

  { title: 'The Thunderstorm',
    passage: ['Dark clouds filled the sky and thunder rumbled.', 'Coco the dog ran and hid under the bed.', 'Jake could hear Coco whimpering softly.', 'He crawled under the bed too and petted her gently.', 'Soon Coco stopped shaking and fell asleep.'],
    mainIdea: { question: 'What is this story mostly about?', choices: ['A boy comforting his scared dog during a storm', 'A boy afraid of the dark', 'A dog that runs away', 'A sunny day at the park'], answerIndex: 0 },
    detail: [
      { question: 'Where did Coco hide?', choices: ['In the closet', 'Under the bed', 'Outside', 'Under the table'], answerIndex: 1 },
      { question: 'What did Jake do to help Coco?', choices: ['Gave her a treat', 'Petted her gently', 'Turned on music', 'Left the room'], answerIndex: 1 },
    ],
    fiveWs: { who: 'Jake and Coco the dog', what: 'Jake comforts his scared dog', when: 'During a thunderstorm', where: 'Under the bed at home', why: 'Coco was scared of the thunder' },
    inference: { question: 'Why did Coco hide under the bed?', hint: 'Think about how the loud thunder might have made her feel.', expected: 'She was scared of the thunder' } },

  { title: 'Bake Sale Day',
    passage: ['Our class had a bake sale to help the animal shelter.', 'First, we baked cookies and muffins on Monday.', 'Next, we made colorful posters.', 'Then, on Friday, we sold treats at a table outside school.', 'We raised enough money to buy blankets for the shelter dogs.'],
    mainIdea: { question: 'What is this story mostly about?', choices: ['A class fundraiser to help shelter animals', 'A class baking contest', 'A trip to an animal shelter', 'A school party'], answerIndex: 0 },
    detail: [
      { question: 'What did they raise money to buy?', choices: ['Toys', 'Blankets', 'Food bowls', 'A new shelter'], answerIndex: 1 },
      { question: 'What day did they bake the treats?', choices: ['Monday', 'Wednesday', 'Friday', 'Sunday'], answerIndex: 0 },
    ],
    fiveWs: { who: 'Our class', what: 'Held a bake sale', when: 'Monday to Friday', where: 'Outside school', why: 'To help the animal shelter' },
    sequencing: ['They baked cookies and muffins.', 'They made posters.', 'They sold treats outside school.', 'They bought blankets for the shelter.'] },

  { title: 'The Puzzle Piece',
    passage: ['Dad and Zoe worked on a 100-piece puzzle all weekend.', 'On Sunday night, only one piece was missing.', 'They looked everywhere in the living room.', "Zoe finally found it stuck to the bottom of her sock.", 'They cheered when the puzzle was finally finished.'],
    mainIdea: { question: 'What is this story mostly about?', choices: ['Finishing a big puzzle together', 'Losing a game piece forever', 'Cleaning the living room', 'A weekend at the park'], answerIndex: 0 },
    detail: [
      { question: 'How many pieces was the puzzle?', choices: ['10', '50', '100', '200'], answerIndex: 2 },
      { question: 'Where did they find the missing piece?', choices: ["Under the couch", "Stuck to Zoe's sock", 'In the kitchen', 'Outside'], answerIndex: 1 },
    ],
    fiveWs: { who: 'Dad and Zoe', what: 'Finish a 100-piece puzzle', when: 'Over the weekend', where: 'In the living room', why: 'One piece was missing and they wanted to finish it' },
    inference: { question: 'How do you think the missing piece got stuck to Zoe\'s sock?', hint: 'Think about where Zoe may have been sitting or walking near the puzzle.', expected: 'She probably stepped on it or sat near it while playing' } },

  { title: 'The Garden Helpers',
    passage: ['Grandma asked Ben and Mia to help in her garden.', 'First, they pulled the weeds.', 'Next, they watered the tomato plants.', 'Then they picked ripe strawberries.', 'Finally, they carried a basket of vegetables inside for dinner.'],
    mainIdea: { question: 'What is this story mostly about?', choices: ['Two kids helping in the garden', 'A trip to the grocery store', 'Planting flowers indoors', 'A picnic in the park'], answerIndex: 0 },
    detail: [
      { question: 'What fruit did they pick?', choices: ['Apples', 'Strawberries', 'Grapes', 'Blueberries'], answerIndex: 1 },
      { question: 'What did they do first?', choices: ['Pulled the weeds', 'Watered plants', 'Picked strawberries', 'Went inside'], answerIndex: 0 },
    ],
    fiveWs: { who: 'Ben and Mia', what: 'Help Grandma in her garden', when: 'One afternoon', where: "In Grandma's garden", why: 'Grandma asked them to help' },
    sequencing: ['They pulled the weeds.', 'They watered the tomato plants.', 'They picked strawberries.', 'They carried vegetables inside.'] },

  { title: 'The Sleepover',
    passage: [" Emma was excited for her first sleepover at Grandma's house.", 'She packed her favorite stuffed bear and her toothbrush.', 'That night, Grandma read her two stories.', 'Emma fell asleep quickly and did not feel scared at all.'],
    mainIdea: { question: 'What is this story mostly about?', choices: ["A girl's first sleepover away from home", 'A scary night at home', 'A trip to the store', 'A birthday sleepover with friends'], answerIndex: 0 },
    detail: [
      { question: 'Who read Emma stories?', choices: ['Her mom', 'Grandma', 'Her sister', 'Her teacher'], answerIndex: 1 },
      { question: 'What did Emma pack besides her toothbrush?', choices: ['A blanket', 'A book', 'Her stuffed bear', 'Pajamas only'], answerIndex: 2 },
    ],
    fiveWs: { who: 'Emma and Grandma', what: "Emma's first sleepover", when: 'One night', where: "At Grandma's house", why: 'It was Emma\'s first time sleeping away from home' },
    inference: { question: 'Why do you think Emma brought her stuffed bear?', hint: 'Think about how the bear might help her feel while sleeping somewhere new.', expected: 'It made her feel safe and comforted away from home' } },

  { title: 'Race to the Bus',
    passage: ['Jack woke up late and heard the bus horn honking outside.', 'He threw on his shoes and grabbed his backpack.', 'He ran down the street as fast as he could.', 'The bus driver saw him and waited.', 'Jack climbed on, out of breath but smiling.'],
    mainIdea: { question: 'What is this story mostly about?', choices: ['A boy racing to catch the bus', 'A boy who misses the bus', 'A walk to school', 'A new bus driver'], answerIndex: 0 },
    detail: [
      { question: 'Why was Jack running?', choices: ['He was late for the bus', 'He was playing tag', 'He lost his shoe', 'He was exercising'], answerIndex: 0 },
      { question: 'How did Jack feel when he got on the bus?', choices: ['Angry', 'Out of breath but smiling', 'Sad', 'Sleepy'], answerIndex: 1 },
    ],
    fiveWs: { who: 'Jack and the bus driver', what: 'Jack races to catch the bus', when: 'One morning, running late', where: 'Down his street to the bus', why: 'He woke up late' },
    sequencing: ['Jack woke up late.', 'He grabbed his backpack.', 'He ran down the street.', 'He climbed on the bus.'] },
];

module.exports = { passages };
