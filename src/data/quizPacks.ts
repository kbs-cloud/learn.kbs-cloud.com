import type { QuizPack } from '../types/curriculum';

export const QUIZ_PACKS: QuizPack[] = [
  // =========================================================================
  // PHASE 1 — Little Explorers (Ages 3–4 / Pre-K)
  // =========================================================================
  {
    id: 'p1-counting-shapes',
    title: 'Counting & Shapes Explorer',
    phase: 1,
    category: 'Math & Logic',
    description: 'Count fun objects from 1 to 10 and spot circles, squares, triangles, and stars.',
    questions: [
      {
        prompt: 'How many sides does a triangle have?',
        choices: ['2 sides', '3 sides', '4 sides', '5 sides'],
        correctIndex: 1,
        explanation: 'Great job! A triangle has 3 straight sides and 3 corners.',
      },
      {
        prompt: 'If you have 2 red apples and 1 green apple, how many apples do you have in all?',
        choices: ['2 apples', '3 apples', '4 apples', '5 apples'],
        correctIndex: 1,
        explanation: 'Awesome counting! 2 apples plus 1 more apple makes 3 apples.',
      },
      {
        prompt: 'Which shape is round like a ball or a wheel, with no corners?',
        choices: ['Square', 'Triangle', 'Circle', 'Rectangle'],
        correctIndex: 2,
        explanation: 'Yes! A circle is completely round and has zero corners.',
      },
      {
        prompt: 'What number comes right after 5 when you count?',
        choices: ['4', '6', '7', '8'],
        correctIndex: 1,
        explanation: 'You got it! Counting goes 1, 2, 3, 4, 5, 6!',
      },
      {
        prompt: 'How many corners does a square have?',
        choices: ['3 corners', '4 corners', '5 corners', '6 corners'],
        correctIndex: 1,
        explanation: 'Nice! A square has 4 equal sides and 4 corners.',
      },
      {
        prompt: 'Count the fingers on one hand. How many fingers are there?',
        choices: ['3', '4', '5', '10'],
        correctIndex: 2,
        explanation: 'High five! One hand has 5 fingers.',
      },
      {
        prompt: 'Which shape looks like a door or a tall cereal box?',
        choices: ['Circle', 'Star', 'Rectangle', 'Oval'],
        correctIndex: 2,
        explanation: 'Way to go! A rectangle has 4 sides—two long sides and two short sides.',
      },
      {
        prompt: 'What number is missing? 1, 2, 3, ___, 5',
        choices: ['4', '6', '7', '0'],
        correctIndex: 0,
        explanation: 'Super! 4 comes right between 3 and 5.',
      },
    ],
  },
  {
    id: 'p1-animal-friends',
    title: 'Animal Friends & Sounds',
    phase: 1,
    category: 'Nature & Science',
    description: 'Meet friendly farm and forest animals, their sounds, and where they live.',
    questions: [
      {
        prompt: 'Which farm animal says "Moo" and gives us milk?',
        choices: ['Sheep', 'Cow', 'Duck', 'Horse'],
        correctIndex: 1,
        explanation: 'Moo-velous! Cows say "Moo" and live on farms.',
      },
      {
        prompt: 'Which animal has a very long trunk to spray water and pick up leaves?',
        choices: ['Giraffe', 'Monkey', 'Elephant', 'Zebra'],
        correctIndex: 2,
        explanation: 'Correct! An elephant uses its long trunk like a nose and a helping hand.',
      },
      {
        prompt: 'What do birds have on their bodies to help them fly?',
        choices: ['Scales', 'Fur', 'Feathers', 'Shells'],
        correctIndex: 2,
        explanation: 'Yay! Birds have feathers and wings that help them fly in the sky.',
      },
      {
        prompt: 'Which animal hops and says "Ribbit" near a pond?',
        choices: ['Frog', 'Dog', 'Cat', 'Pig'],
        correctIndex: 0,
        explanation: 'Ribbit! Frogs love hopping near ponds and catching bugs.',
      },
      {
        prompt: 'What is a baby dog called?',
        choices: ['Kitten', 'Puppy', 'Duckling', 'Calf'],
        correctIndex: 1,
        explanation: 'Woof! A baby dog is called a puppy.',
      },
      {
        prompt: 'Which animal carries its hard house right on its back?',
        choices: ['Rabbit', 'Turtle', 'Fox', 'Bee'],
        correctIndex: 1,
        explanation: 'Nice! A turtle has a hard shell on its back to stay safe.',
      },
      {
        prompt: 'Which yellow-and-black insect buzzes and makes sweet honey?',
        choices: ['Ant', 'Butterfly', 'Bee', 'Ladybug'],
        correctIndex: 2,
        explanation: 'Bzzz! Bees visit flowers and make delicious honey.',
      },
      {
        prompt: 'Where do fish swim and live?',
        choices: ['In trees', 'Under the ground', 'In water', 'In clouds'],
        correctIndex: 2,
        explanation: 'Splash! Fish use their fins and gills to live in water.',
      },
    ],
  },

  // =========================================================================
  // PHASE 2 — Early Readers (Ages 4–5 / Kindergarten)
  // =========================================================================
  {
    id: 'p2-phonics-rhymes',
    title: 'Early Phonics & Rhymes',
    phase: 2,
    category: 'Phonics',
    description: 'Practice beginning letter sounds, rhyming word families, and short vowel words.',
    questions: [
      {
        prompt: 'Which word rhymes with "cat"?',
        choices: ['Dog', 'Hat', 'Cup', 'Sun'],
        correctIndex: 1,
        explanation: 'Great rhyming! "Cat" and "hat" both end with the "-at" sound.',
      },
      {
        prompt: 'What letter makes the first sound in "sun"?',
        choices: ['M', 'S', 'T', 'B'],
        correctIndex: 1,
        explanation: 'Spot on! "Sun" starts with the /s/ sound made by the letter S.',
      },
      {
        prompt: 'Which word has the short "i" sound, like in "pig"?',
        choices: ['Dig', 'Dog', 'Bag', 'Bug'],
        correctIndex: 0,
        explanation: 'Nice! "Dig" and "pig" both have the short "i" sound.',
      },
      {
        prompt: 'Which word does NOT rhyme with "hop"?',
        choices: ['Mop', 'Top', 'Pop', 'Map'],
        correctIndex: 3,
        explanation: 'Good ear! "Mop", "top", and "pop" end in "-op", while "map" ends in "-ap".',
      },
      {
        prompt: 'Put the sounds together: /b/ - /e/ - /d/. What word do you get?',
        choices: ['Bad', 'Bed', 'Bud', 'Bid'],
        correctIndex: 1,
        explanation: 'Awesome blending! /b/ + /e/ + /d/ spells "bed".',
      },
      {
        prompt: 'Which word starts with the same sound as "ball"?',
        choices: ['Fish', 'Boat', 'Tree', 'Kite'],
        correctIndex: 1,
        explanation: 'Yes! Both "ball" and "boat" begin with the /b/ sound.',
      },
      {
        prompt: 'How many syllables (beats) are in the word "apple"?',
        choices: ['1 beat', '2 beats', '3 beats', '4 beats'],
        correctIndex: 1,
        explanation: 'Clap it out: ap-ple! That is 2 beats.',
      },
      {
        prompt: 'Which word rhymes with "cake"?',
        choices: ['Lake', 'Bike', 'Book', 'Sock'],
        correctIndex: 0,
        explanation: 'Sweet! "Cake" and "lake" both end with the "-ake" sound.',
      },
    ],
  },
  {
    id: 'p2-seasons-living',
    title: 'Seasons & Living Things',
    phase: 2,
    category: 'Nature & Science',
    description: 'Explore the four seasons, plant growth, and what living things need to survive.',
    questions: [
      {
        prompt: 'In which season do leaves turn orange and red and fall from many trees?',
        choices: ['Spring', 'Summer', 'Fall (Autumn)', 'Winter'],
        correctIndex: 2,
        explanation: 'That is right! In fall (autumn), the air cools and many leaves change color and drop.',
      },
      {
        prompt: 'What do plants need from the sky to help them grow?',
        choices: ['Sunlight and rain', 'Snow and ice', 'Rocks and sand', 'Darkness only'],
        correctIndex: 0,
        explanation: 'Green thumb! Plants use sunlight and water (rain) to make food and grow.',
      },
      {
        prompt: 'Which part of a plant grows underground and drinks up water?',
        choices: ['Flower', 'Leaf', 'Roots', 'Stem'],
        correctIndex: 2,
        explanation: 'Great job! Roots hold the plant in the soil and soak up water.',
      },
      {
        prompt: 'Which of these is a LIVING thing?',
        choices: ['A wooden chair', 'A puppy', 'A smooth rock', 'A toy truck'],
        correctIndex: 1,
        explanation: 'Yes! A puppy grows, eats, breathes, and moves on its own.',
      },
      {
        prompt: 'Which season is usually the coldest, when we wear warm coats and mittens?',
        choices: ['Summer', 'Spring', 'Winter', 'Fall'],
        correctIndex: 2,
        explanation: 'Brrr! Winter is the coldest season of the year.',
      },
      {
        prompt: 'What does a seed grow into when it gets soil, water, and sun?',
        choices: ['A cloud', 'A new plant', 'A pebble', 'A seashell'],
        correctIndex: 1,
        explanation: 'Amazing! A tiny seed sprouts roots and a stem to become a new plant.',
      },
      {
        prompt: 'In which season do many flowers bloom and baby birds hatch?',
        choices: ['Spring', 'Winter', 'Late Fall', 'Midnight'],
        correctIndex: 0,
        explanation: 'Hooray! Spring brings warmer weather, blooming flowers, and baby animals.',
      },
      {
        prompt: 'Which sense do you use to listen to music or a bird singing?',
        choices: ['Taste', 'Smell', 'Hearing', 'Touch'],
        correctIndex: 2,
        explanation: 'You nailed it! Our ears give us the sense of hearing.',
      },
    ],
  },

  // =========================================================================
  // PHASE 3 — Growing Readers (Ages 6–7 / Grades 1–2)
  // =========================================================================
  {
    id: 'p3-math-time',
    title: 'Addition, Subtraction & Time',
    phase: 3,
    category: 'Math & Logic',
    description: 'Solve two-step addition and subtraction within 20, skip-counting, and telling time.',
    questions: [
      {
        prompt: 'What is 8 + 7?',
        choices: ['13', '14', '15', '16'],
        correctIndex: 2,
        explanation: 'Great math! 8 + 2 = 10, and 10 + 5 = 15.',
      },
      {
        prompt: 'Mia had 16 stickers. She gave 9 to her friend. How many stickers does Mia have left?',
        choices: ['5 stickers', '6 stickers', '7 stickers', '8 stickers'],
        correctIndex: 2,
        explanation: 'Nice! 16 - 9 = 7 stickers remaining.',
      },
      {
        prompt: 'On a clock, the short hour hand points to 3 and the long minute hand points to 12. What time is it?',
        choices: ['12:03', '3:00', '3:12', '6:00'],
        correctIndex: 1,
        explanation: 'Right on time! When the minute hand is on 12 and the hour hand is on 3, it is 3:00.',
      },
      {
        prompt: 'Count by 5s: 5, 10, 15, ___, 25. What number is missing?',
        choices: ['18', '20', '22', '30'],
        correctIndex: 1,
        explanation: 'Super skip-counting! 15 + 5 = 20.',
      },
      {
        prompt: 'Which number is an EVEN number?',
        choices: ['7', '11', '14', '19'],
        correctIndex: 2,
        explanation: 'Yes! Even numbers end in 0, 2, 4, 6, or 8, so 14 is even.',
      },
      {
        prompt: 'How many minutes are in half an hour?',
        choices: ['15 minutes', '20 minutes', '30 minutes', '60 minutes'],
        correctIndex: 2,
        explanation: 'Correct! A full hour is 60 minutes, so half an hour is 30 minutes.',
      },
      {
        prompt: 'What is 12 + 8?',
        choices: ['18', '19', '20', '21'],
        correctIndex: 2,
        explanation: 'Awesome! 2 + 8 = 10, plus the 10 from 12 equals 20.',
      },
      {
        prompt: 'Which coin is worth 25 cents in U.S. money?',
        choices: ['Penny', 'Nickel', 'Dime', 'Quarter'],
        correctIndex: 3,
        explanation: 'Ka-ching! A quarter is worth 25 cents.',
      },
    ],
  },
  {
    id: 'p3-habitats-weather',
    title: 'Habitats & Weather',
    phase: 3,
    category: 'Nature & Science',
    description: 'Discover animal habitats, the water cycle, and how weather changes around the world.',
    questions: [
      {
        prompt: 'Which habitat is very dry, sandy, and gets very little rain?',
        choices: ['Rainforest', 'Desert', 'Ocean', 'Wetland'],
        correctIndex: 1,
        explanation: 'Correct! Deserts receive very little rain, and plants like cacti store water to survive.',
      },
      {
        prompt: 'What is a cloud made of?',
        choices: ['White cotton', 'Tiny drops of water or ice', 'Smoke from trees', 'Soft snowmen'],
        correctIndex: 1,
        explanation: 'Great science thinking! Clouds form when water vapor cools into tiny water droplets or ice crystals.',
      },
      {
        prompt: 'Which tool do we use to measure how hot or cold the air is?',
        choices: ['Ruler', 'Thermometer', 'Compass', 'Scale'],
        correctIndex: 1,
        explanation: 'Spot on! A thermometer measures temperature.',
      },
      {
        prompt: 'Why do polar bears have thick fur and a layer of fat?',
        choices: ['To help them climb trees', 'To stay warm in the icy Arctic', 'To breathe underwater', 'To run faster in sand'],
        correctIndex: 1,
        explanation: 'Brrr-illiant! Thick fur and blubber keep polar bears warm in freezing Arctic temperatures.',
      },
      {
        prompt: 'When the sun warms puddles and water turns into invisible gas rising into the air, what is that called?',
        choices: ['Freezing', 'Evaporation', 'Melting', 'Thunder'],
        correctIndex: 1,
        explanation: 'Awesome! Evaporation is when liquid water warms up and turns into water vapor.',
      },
      {
        prompt: 'Which habitat is home to whales, sea turtles, and coral reefs?',
        choices: ['Grassland', 'Tundra', 'Ocean', 'Cave'],
        correctIndex: 2,
        explanation: 'Splash! Oceans are salty water habitats filled with amazing sea life.',
      },
      {
        prompt: 'What type of animal is a frog, which can live both in water and on land?',
        choices: ['Mammal', 'Reptile', 'Amphibian', 'Insect'],
        correctIndex: 2,
        explanation: 'Nice! Amphibians like frogs start life in water and can live on land as adults.',
      },
      {
        prompt: 'What causes a rainbow to appear in the sky?',
        choices: ['Wind blowing leaves', 'Sunlight shining through raindrops', 'Lightning hitting clouds', 'Birds flying in a line'],
        correctIndex: 1,
        explanation: 'Colorful! Sunlight bends and splits into colors when it passes through raindrops.',
      },
    ],
  },

  // =========================================================================
  // PHASE 4 — Confident Learners (Ages 8–9 / Grades 3–4)
  // =========================================================================
  {
    id: 'p4-mult-fractions',
    title: 'Multiplication, Fractions & Logic',
    phase: 4,
    category: 'Math & Logic',
    description: 'Master multiplication facts, equivalent fractions, perimeter, and word-problem logic.',
    skills: ['Multiplication', 'Division', 'Fractions', 'Perimeter'],
    questions: [
      {
        prompt: 'What is 7 × 8?',
        choices: ['54', '56', '58', '64'],
        correctIndex: 1,
        explanation: 'Bullseye! 7 × 8 = 56.',
      },
      {
        prompt: 'A pizza is cut into 8 equal slices. Leo eats 2 slices. What fraction of the pizza did Leo eat (in simplest form)?',
        choices: ['1/2', '1/3', '1/4', '2/6'],
        correctIndex: 2,
        explanation: 'Yum! 2/8 simplifies to 1/4 because both 2 and 8 divide by 2.',
      },
      {
        prompt: 'A rectangle is 6 cm long and 4 cm wide. What is its perimeter?',
        choices: ['10 cm', '20 cm', '24 cm', '16 cm'],
        correctIndex: 1,
        explanation: 'Great geometry! Perimeter is all sides added together: 6 + 4 + 6 + 4 = 20 cm.',
      },
      {
        prompt: 'If 48 pencils are shared equally among 6 students, how many pencils does each student get?',
        choices: ['6 pencils', '7 pencils', '8 pencils', '9 pencils'],
        correctIndex: 2,
        explanation: 'Fair share! 48 ÷ 6 = 8 pencils per student.',
      },
      {
        prompt: 'Which fraction is GREATER than 1/2?',
        choices: ['2/5', '3/8', '5/8', '1/4'],
        correctIndex: 2,
        explanation: 'Smart thinking! Half of 8 is 4/8, so 5/8 is greater than 1/2.',
      },
      {
        prompt: 'What is the area of a square with sides of 5 inches?',
        choices: ['10 square inches', '20 square inches', '25 square inches', '15 square inches'],
        correctIndex: 2,
        explanation: 'Nice! Area of a square = side × side = 5 × 5 = 25 square inches.',
      },
      {
        prompt: 'Look at the pattern: 3, 6, 12, 24, ___. What number comes next?',
        choices: ['30', '36', '48', '42'],
        correctIndex: 2,
        explanation: 'Sharp eyes! Each number doubles (× 2), so 24 × 2 = 48.',
      },
      {
        prompt: 'A movie starts at 2:15 PM and lasts 1 hour and 30 minutes. What time does it end?',
        choices: ['3:30 PM', '3:45 PM', '4:00 PM', '4:15 PM'],
        correctIndex: 1,
        explanation: 'Right on! 2:15 + 1 hour = 3:15, plus 30 minutes = 3:45 PM.',
      },
    ],
  },
  {
    id: 'p4-solar-earth',
    title: 'Solar System & Earth Science',
    phase: 4,
    category: 'Nature & Science',
    description: 'Journey through the planets, moon phases, rocks, and Earth’s changing surface.',
    questions: [
      {
        prompt: 'Which planet is closest to the Sun?',
        choices: ['Venus', 'Mercury', 'Mars', 'Earth'],
        correctIndex: 1,
        explanation: 'Blast off! Mercury is the closest planet to the Sun.',
      },
      {
        prompt: 'Which planet is famous for its bright, wide rings made of ice and rock?',
        choices: ['Jupiter', 'Uranus', 'Saturn', 'Neptune'],
        correctIndex: 2,
        explanation: 'Stellar! Saturn has the brightest and most famous ring system in our solar system.',
      },
      {
        prompt: 'How long does it take Earth to make one complete trip (orbit) around the Sun?',
        choices: ['24 hours', 'About 30 days', 'About 365 days (1 year)', '10 years'],
        correctIndex: 2,
        explanation: 'Correct! One Earth orbit around the Sun takes about 365 days, which is one year.',
      },
      {
        prompt: 'What kind of rock is formed when melted lava or magma cools and hardens?',
        choices: ['Sedimentary rock', 'Igneous rock', 'Metamorphic rock', 'Sandstone'],
        correctIndex: 1,
        explanation: 'Volcanic knowledge! Igneous rock forms from cooled magma or lava.',
      },
      {
        prompt: 'Why does the Moon appear to change shape over a month?',
        choices: [
          'The Moon actually shrinks and grows',
          'Clouds cover half of the Moon',
          'We see different amounts of the Moon’s sunlit side as it orbits Earth',
          'The Sun turns off at night',
        ],
        correctIndex: 2,
        explanation: 'Awesome astronomy! Moon phases happen because we see different angles of the sunlit side of the Moon.',
      },
      {
        prompt: 'What is the largest planet in our solar system?',
        choices: ['Earth', 'Mars', 'Saturn', 'Jupiter'],
        correctIndex: 3,
        explanation: 'Giant answer! Jupiter is the largest planet in our solar system.',
      },
      {
        prompt: 'When wind and water slowly carry away soil and rock from one place to another, what is it called?',
        choices: ['Erosion', 'Condensation', 'Magnetism', 'Gravity'],
        correctIndex: 0,
        explanation: 'Rock solid! Erosion is the movement of weathered rock and soil by wind, water, or ice.',
      },
      {
        prompt: 'What force pulls objects toward the center of Earth and keeps planets orbiting the Sun?',
        choices: ['Friction', 'Gravity', 'Electricity', 'Sound'],
        correctIndex: 1,
        explanation: 'Grounded in science! Gravity is the invisible pull between masses.',
      },
    ],
  },

  // =========================================================================
  // PHASE 5 — Independent Thinkers (Ages 10–12 / Grades 5–6)
  // =========================================================================
  {
    id: 'p5-ratios-geometry',
    title: 'Ratios, Geometry & Problem Solving',
    phase: 5,
    category: 'Math & Logic',
    description: 'Tackle ratios, percentages, order of operations, volume, and triangle geometry.',
    questions: [
      {
        prompt: 'Using order of operations (PEMDAS), what is the value of 4 + 3 × (6 − 2)?',
        choices: ['28', '16', '14', '20'],
        correctIndex: 1,
        explanation: 'Great precision! Parentheses first: (6 − 2) = 4; multiply next: 3 × 4 = 12; add last: 4 + 12 = 16.',
      },
      {
        prompt: 'A trail mix recipe uses 2 cups of raisins for every 5 cups of oats. If you use 15 cups of oats, how many cups of raisins do you need?',
        choices: ['4 cups', '5 cups', '6 cups', '8 cups'],
        correctIndex: 2,
        explanation: 'Proportional reasoning! 15 is 3 times 5, so 2 × 3 = 6 cups of raisins.',
      },
      {
        prompt: 'What is 25% of 80?',
        choices: ['15', '20', '25', '40'],
        correctIndex: 1,
        explanation: 'Spot on! 25% is the same as 1/4, and 80 ÷ 4 = 20.',
      },
      {
        prompt: 'The three interior angles of any triangle always add up to how many degrees?',
        choices: ['90°', '180°', '270°', '360°'],
        correctIndex: 1,
        explanation: 'Classic geometry! Every triangle’s interior angles sum to 180°.',
      },
      {
        prompt: 'What is the volume of a rectangular box that is 5 cm long, 3 cm wide, and 4 cm tall?',
        choices: ['12 cm³', '45 cm³', '60 cm³', '120 cm³'],
        correctIndex: 2,
        explanation: 'Solid work! Volume = length × width × height = 5 × 3 × 4 = 60 cm³.',
      },
      {
        prompt: 'Which decimal is equivalent to 3/4?',
        choices: ['0.25', '0.34', '0.75', '0.80'],
        correctIndex: 2,
        explanation: 'Nice! 3 divided by 4 equals 0.75.',
      },
      {
        prompt: 'If 3x + 5 = 20, what is the value of x?',
        choices: ['3', '4', '5', '6'],
        correctIndex: 2,
        explanation: 'Algebraic! Subtract 5 from both sides to get 3x = 15, then divide by 3: x = 5.',
      },
      {
        prompt: 'What is the greatest common factor (GCF) of 24 and 36?',
        choices: ['6', '8', '12', '18'],
        correctIndex: 2,
        explanation: 'Factor master! 12 is the largest number that divides evenly into both 24 and 36.',
      },
    ],
  },
  {
    id: 'p5-history-science',
    title: 'World History & Scientific Method',
    phase: 5,
    category: 'World & History',
    description: 'Test your knowledge of ancient civilizations, key inventions, and scientific inquiry.',
    questions: [
      {
        prompt: 'In the scientific method, what is an educated, testable prediction called?',
        choices: ['A conclusion', 'A hypothesis', 'A variable', 'A graph'],
        correctIndex: 1,
        explanation: 'Great thinking! A hypothesis is a testable prediction before running an experiment.',
      },
      {
        prompt: 'Which ancient river valley civilization built the Great Pyramids at Giza?',
        choices: ['Ancient Mesopotamia', 'Ancient Egypt', 'Ancient Greece', 'The Inca Empire'],
        correctIndex: 1,
        explanation: 'Monumental! The Great Pyramids were built along the Nile River in Ancient Egypt.',
      },
      {
        prompt: 'In an experiment, what do we call the ONE factor that the scientist intentionally changes to test its effect?',
        choices: ['Independent variable', 'Control group', 'Constant', 'Observation'],
        correctIndex: 0,
        explanation: 'Lab pro! The independent variable is the factor you change on purpose to see what happens.',
      },
      {
        prompt: 'Which 15th-century European invention by Johannes Gutenberg made books much faster and cheaper to produce?',
        choices: ['The steam engine', 'The movable-type printing press', 'The telescope', 'The telegraph'],
        correctIndex: 1,
        explanation: 'Historic! Gutenberg’s movable-type printing press helped spread knowledge across the world.',
      },
      {
        prompt: 'During photosynthesis, plants take in carbon dioxide and water using sunlight. What gas do they release?',
        choices: ['Nitrogen', 'Helium', 'Oxygen', 'Argon'],
        correctIndex: 2,
        explanation: 'Breath of fresh air! Plants release oxygen as a product of photosynthesis.',
      },
      {
        prompt: 'What ancient trade network connected East Asia with the Mediterranean world, carrying silk, spices, and ideas?',
        choices: ['The Silk Road', 'The Panama Canal', 'The Pony Express', 'The Oregon Trail'],
        correctIndex: 0,
        explanation: 'Well traveled! The Silk Road linked China, Central Asia, the Middle East, and Europe.',
      },
      {
        prompt: 'Why is it important for other scientists to be able to repeat an experiment and get similar results?',
        choices: [
          'So it takes longer to finish',
          'To verify that the findings are reliable and not just luck',
          'To use up extra lab supplies',
          'To avoid writing a conclusion',
        ],
        correctIndex: 1,
        explanation: 'True scientist! Reproducibility confirms that results are trustworthy and accurate.',
      },
      {
        prompt: 'Which ancient civilization is known as the birthplace of democracy in the city-state of Athens?',
        choices: ['Ancient Rome', 'Ancient Greece', 'Ancient China', 'Ancient Maya'],
        correctIndex: 1,
        explanation: 'Civic wisdom! Citizens in ancient Athens practiced an early form of direct democracy.',
      },
    ],
  },
];
