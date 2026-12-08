import type { LessonVisual } from './mathLessons';

type Hint = { method: string; text: string };
type Hints = readonly [Hint, Hint];

type CheckedProblem = {
  prompt: string;
  visual?: LessonVisual;
  hints: Hints;
  solution: string;
  alternateSolution: string;
} & (
  | { kind: 'number'; answer: string; format?: 'fraction' }
  | { kind: 'choice'; options: readonly string[]; answer: number }
);

type LessonPractice = {
  problems: readonly [CheckedProblem, CheckedProblem];
  reflectionHints: Hints;
  reflectionAlternateSolution: string;
};

export const MATH_LESSON_PRACTICE = {
  counting: {
    problems: [
      {
        kind: 'number',
        prompt: 'How many dots are in this row?',
        visual: { kind: 'rows', rows: ['● ● ● ● ● ● ● ●'], description: 'A row of dots: dot, dot, dot, dot, dot, dot, dot, dot.' },
        answer: '8',
        hints: [
          { method: 'Point and count', text: 'Start at the left. Say one number every time you point to the next dot.' },
          { method: 'Count in pairs', text: 'Draw a loop around every two dots. Count up by twos, once for each pair.' },
        ],
        solution: 'Point to each dot from left to right. The last number you say is 8.',
        alternateSolution: 'Circle the dots in pairs. Count one pair at a time by twos: 2, 4, 6, 8.',
      },
      {
        kind: 'choice',
        prompt: 'Mina counts 5 shells. She spreads them out and counts them again. How many shells should she count this time?',
        options: ['4 shells', '5 shells', '6 shells'],
        answer: 1,
        hints: [
          { method: 'Move real objects', text: 'Set out five small objects. Move them farther apart, then touch each one as you count it.' },
          { method: 'Match before and after', text: 'Think about where each shell went. Can you match each shell before the move to a shell afterward?' },
        ],
        solution: 'Set out 5 counters and spread them apart. Touch each counter once as you recount. The last number is still 5.',
        alternateSolution: 'Match every shell in the first arrangement to that same shell after the move. All 5 shells have a match.',
      },
    ],
    reflectionHints: [
      { method: 'Point in a new order', text: 'Mark which object you start with, and point to each object once before you stop.' },
      { method: 'Move and count', text: 'Move each object to a separate pile as you count it, then repeat in a different order.' },
    ],
    reflectionAlternateSolution: 'Move the objects to a new pile one at a time. The pile reaches 7 either time, even when a different object goes in first.',
  },
  'place-value': {
    problems: [
      {
        kind: 'number',
        prompt: 'What number is made of 6 tens and 3 ones?',
        answer: '63',
        hints: [
          { method: 'Count bundles', text: 'Count six bundles by tens. Add the three loose ones afterward.' },
          { method: 'Use a place-value chart', text: 'Write 6 under Tens and 3 under Ones. Read the two digits as one number.' },
        ],
        solution: '63. Six tens are worth 60, and three ones are worth 3. Together they make 63.',
        alternateSolution: 'In a place-value chart, write 6 in the tens column and 3 in the ones column. Read the digits together as 63.',
      },
      {
        kind: 'choice',
        prompt: 'Which shows another way to make 47?',
        options: ['3 tens and 7 ones', '3 tens and 17 ones', '4 tens and 17 ones'],
        answer: 1,
        hints: [
          { method: 'Trade a ten', text: 'Start with 4 bundles of ten and 7 loose ones. Untie one bundle. Count the bundles and loose ones again.' },
          { method: 'Write expanded sums', text: 'Turn each option into tens plus ones. See which sum equals 47.' },
        ],
        solution: '3 tens and 17 ones make 47. Trading one of the 4 tens adds 10 loose ones, so 30 + 17 = 47.',
        alternateSolution: 'Compare the sums in the choices: 30 + 7 = 37, 30 + 17 = 47, and 40 + 17 = 57. The middle choice makes 47.',
      },
    ],
    reflectionHints: [
      { method: 'Open one bundle', text: 'Start with 5 bundles of ten and 2 singles. Open exactly one bundle and keep all its sticks.' },
      { method: 'Subtract the bundles', text: 'Four tens are worth 40. Find the difference between 52 and 40 to count the loose ones.' },
    ],
    reflectionAlternateSolution: 'The digits stand for 50 and 2. Start instead with 4 tens, or 40. Subtract 40 from 52 to find the 12 loose ones.',
  },
  addition: {
    problems: [
      {
        kind: 'number',
        prompt: 'What is 7 + 6?',
        answer: '13',
        hints: [
          { method: 'Count on', text: 'Start at 7. Make six one-step jumps to the right on a number line.' },
          { method: 'Make a ten', text: 'Use 3 from the 6 to get from 7 to 10. How much of the 6 is still left to add?' },
        ],
        solution: '13. Split 6 into 3 and 3. Add 3 to reach 10, then add the other 3.',
        alternateSolution: 'Start at 7 and count six steps forward: 8, 9, 10, 11, 12, 13.',
      },
      {
        kind: 'choice',
        prompt: 'Nia has 9 red beads and 4 blue beads. Which expression gives the same total as 9 + 4?',
        options: ['10 + 4', '10 + 3', '9 + 3'],
        answer: 1,
        hints: [
          { method: 'Move a bead', text: 'Move one blue bead next to the red ones. How large are the two piles now?' },
          { method: 'Check the totals', text: 'Count four steps up from 9. Then compare the total with each expression.' },
        ],
        solution: '10 + 3. Move one of the 4 blue beads to the red pile. The piles become 10 and 3, and the total stays 13.',
        alternateSolution: 'Count four more from 9 to get 13. The three choices total 14, 13, and 12. Only 10 + 3 also gives 13.',
      },
    ],
    reflectionHints: [
      { method: 'Count up', text: 'Start at 9 and count six steps forward. Keep track of the steps on your fingers or a number line.' },
      { method: 'Make a ten', text: 'Use one of the 6 to reach 10. Add what remains.' },
    ],
    reflectionAlternateSolution: 'Count six steps forward from 9: 10, 11, 12, 13, 14, 15. The sixth step lands on 15.',
  },
  subtraction: {
    problems: [
      {
        kind: 'number',
        prompt: 'What is 14 − 6?',
        answer: '8',
        hints: [
          { method: 'Take away in parts', text: 'Take away 4 to land on 10. How much of the 6 still needs to be taken away?' },
          { method: 'Count up', text: 'Start at 6. Count up to 10, then up to 14. Add the two distances.' },
        ],
        solution: '8. Take away 4 to reach 10, then take away 2 more. You can check that 6 + 8 = 14.',
        alternateSolution: 'Count up from 6 to 10 in 4 jumps, then from 10 to 14 in 4 more. The gap is 4 + 4 = 8.',
      },
      {
        kind: 'choice',
        prompt: 'Cal has 17 cards and Imani has 12. Which equation finds how many more cards Cal has?',
        options: ['17 + 12 = □', '12 + □ = 17', '17 + □ = 12'],
        answer: 1,
        hints: [
          { method: 'Match pairs', text: 'Pair one of Cal’s cards with each of Imani’s. Think about what the unpaired cards represent.' },
          { method: 'Think of a gap', text: 'Start at 12 on a number line. Which equation describes how far you need to go to reach 17?' },
        ],
        solution: '12 + □ = 17. The blank is the gap between 12 and 17, or 5 cards. You can also write 17 − 12 = 5.',
        alternateSolution: 'Pair one of Cal’s cards with each of Imani’s 12. Cal has 5 unpaired cards. Cal’s pile is the 12 matched cards plus the 5 extras, so 12 + □ = 17.',
      },
    ],
    reflectionHints: [
      { method: 'Take away to the nearest ten', text: 'Take away 5 from 15 to get to 10 first. Then remove the rest of the 9.' },
      { method: 'Count up from 9', text: 'Count the steps from 9 to 10, then from 10 to 15.' },
    ],
    reflectionAlternateSolution: 'Split the 9 into 5 and 4. Take away 5 from 15 to reach 10, then take away 4 to get 6. Check with 9 + 6 = 15.',
  },
  'missing-parts': {
    problems: [
      {
        kind: 'number',
        prompt: 'What fills the blank in □ + 8 = 15?',
        answer: '7',
        hints: [
          { method: 'Draw the whole', text: 'Make 15 spots. Fill 8 of them and count the ones that are still empty.' },
          { method: 'Subtract the known part', text: 'Start with the total, 15. Take away the known part, 8.' },
        ],
        solution: '7. Fifteen minus eight leaves seven, and 7 + 8 = 15.',
        alternateSolution: 'Draw 15 spots, fill 8, and count the empty spots. Seven are empty, so 7 fills the blank.',
      },
      {
        kind: 'choice',
        prompt: 'A basket holds 13 apples. Six are green, and the rest are red. Which equation finds the number of red apples?',
        options: ['13 + 6 = □', '6 + □ = 13', '□ + 13 = 6'],
        answer: 1,
        hints: [
          { method: 'Draw a part-whole bar', text: 'Show the whole basket as one bar. Label one part 6 and the other part with a blank.' },
          { method: 'Say the equation aloud', text: 'Say “green apples plus red apples equals all the apples,” then match the numbers to those words.' },
        ],
        solution: '6 + □ = 13. The two colors together make 13. Subtract 6 to find 7 red apples.',
        alternateSolution: 'Draw a bar of 13 boxes and color the first 6 green. The other 7 boxes are red. The green part plus the red part equals the whole, so 6 + □ = 13.',
      },
    ],
    reflectionHints: [
      { method: 'Count empty spots', text: 'Draw 12 spots and fill 7. The empty ones show the missing part.' },
      { method: 'Use subtraction', text: 'Take the known part, 7, away from the total, 12.' },
    ],
    reflectionAlternateSolution: 'Draw 12 spots and fill 7. The 5 open spots represent the missing part. Filling those spots makes all 12.',
  },
  multiplication: {
    problems: [
      {
        kind: 'number',
        prompt: 'Four tables have 3 seats each. How many seats are there altogether?',
        answer: '12',
        hints: [
          { method: 'Add equal groups', text: 'Write down a 3 for each of the four tables and add those groups.' },
          { method: 'Draw an array', text: 'Draw four rows and put three marks in each row. You can count along the rows or down the columns.' },
        ],
        solution: '12 seats. There are four groups of 3, so 3 + 3 + 3 + 3 = 12.',
        alternateSolution: 'Draw 4 rows of 3 seats. Read the 3 columns instead, with 4 marks in each. Count 4, 8, 12 down the columns.',
      },
      {
        kind: 'choice',
        prompt: 'A tray has 2 rows of 5 muffins. The cook gives the tray a quarter turn. How are the muffins grouped into rows after the turn?',
        options: ['2 groups of 2', '5 groups of 5', '5 groups of 2'],
        answer: 2,
        hints: [
          { method: 'Turn a drawing', text: 'Draw 2 rows of 5 marks or build the rows with counters. Rotate the page and count along the new rows.' },
          { method: 'Follow the columns', text: 'Line up the two original rows. Each column has one muffin from each row. How many columns are there?' },
        ],
        solution: '5 groups of 2. The same 10 muffins can be counted as 2 rows of 5 or 5 columns of 2.',
        alternateSolution: 'Draw the tray, then give the drawing a quarter turn. Each of the 5 old columns becomes a row with 2 muffins.',
      },
    ],
    reflectionHints: [
      { method: 'Trace the columns', text: 'Touch the marks in one column at a time. Count how many marks are in each column and how many columns there are.' },
      { method: 'Use repeated addition', text: 'After you turn the array, write a 2 once for each new row. Translate the repeated addition to multiplication.' },
    ],
    reflectionAlternateSolution: 'Turn the array and add 2 for every new row: 2 + 2 + 2 + 2 + 2 + 2. That’s 6 groups of 2, written 6 × 2.',
  },
  division: {
    problems: [
      {
        kind: 'number',
        prompt: 'Share 18 crayons equally among 3 children. How many does each child receive?',
        answer: '6',
        hints: [
          { method: 'Deal the crayons', text: 'Draw three circles and put one mark in each circle per round. Stop after dealing all 18.' },
          { method: 'Find the missing factor', text: 'Finish the sentence: Three equal groups of how many make 18?' },
        ],
        solution: '6 crayons each. Three groups of 6 use all 18 crayons, so 18 ÷ 3 = 6.',
        alternateSolution: 'Deal the crayons to 3 children one at a time. After 6 rounds of dealing 3 crayons, all 18 are used and each child has 6.',
      },
      {
        kind: 'choice',
        prompt: 'You pack 20 oranges into bags of 4. In 20 ÷ 4 = 5, what does the 5 count?',
        options: ['The number of oranges', 'The number of oranges in a bag', 'The number of bags'],
        answer: 2,
        hints: [
          { method: 'Make groups', text: 'Draw oranges in groups of four until you have used all 20. What did you make one of each time?' },
          { method: 'Check with multiplication', text: 'Five groups of four make 20. Look back at the story to decide what one group is.' },
        ],
        solution: 'Draw 20 oranges and circle groups of 4. You can circle 5 groups, with one circle for each bag.',
        alternateSolution: 'Check with 5 × 4 = 20. The 4 is the number of oranges per bag, so the 5 is the number of bags.',
      },
    ],
    reflectionHints: [
      { method: 'Count groups', text: 'Circle 3 stickers at a time until you have circled 15. Each circle fills one envelope.' },
      { method: 'Use multiplication', text: 'Find how many times you can count by threes to reach 15.' },
    ],
    reflectionAlternateSolution: 'Subtract 3 for each filled envelope. The remaining stickers go 15, 12, 9, 6, 3, 0. That’s 5 subtractions, so 5 envelopes.',
  },
  'what-is-a-fraction': {
    problems: [
      {
        kind: 'number',
        format: 'fraction',
        prompt: 'What fraction of the strip is marked? Write a fraction.',
        visual: { kind: 'fractions', bars: [{ label: 'One whole strip', parts: 8, shaded: 4 }] },
        answer: '1/2',
        hints: [
          { method: 'Count the parts', text: 'Put the number of marked boxes above the number of all the equal boxes.' },
          { method: 'Find the halfway point', text: 'Imagine folding the strip in half. See whether the marked part would cover exactly one side.' },
        ],
        solution: '4/8 or 1/2. Four of the eight equal parts are marked, covering exactly half the strip.',
        alternateSolution: 'Fold the whole strip in half. The marked amount fits exactly on one side of the fold, so it’s 1/2.',
      },
      {
        kind: 'choice',
        prompt: 'Which describes 2/3 of a whole sandwich?',
        options: ['2 of 3 equal pieces', '3 of 2 equal pieces', '2 of 3 pieces that are different sizes'],
        answer: 0,
        hints: [
          { method: 'Draw and shade', text: 'Draw a whole sandwich. Split it into thirds, then shade the number of thirds named on top.' },
          { method: 'Read from the bottom up', text: 'Start with the bottom number to read how many equal pieces make the whole. Then read how many to take.' },
        ],
        solution: '2 of 3 equal pieces. The denominator describes how the whole is split, and the numerator counts the selected pieces.',
        alternateSolution: 'Draw a sandwich and split it into three same-sized parts. Shade two parts. That picture matches the choice “2 of 3 equal pieces.”',
      },
    ],
    reflectionHints: [
      { method: 'Count partition lines', text: 'Make five same-sized spaces in your strip. The spaces are the parts you’ll count.' },
      { method: 'Use a number line', text: 'Divide the distance from 0 to 1 into five equal steps. Count two steps, then mark the same length on your strip.' },
    ],
    reflectionAlternateSolution: 'Mark five equal steps from 0 to 1 on a number line. Two steps reach 2/5. Align the whole strip with the line and mark it up to that point.',
  },
  'equivalent-fractions': {
    problems: [
      {
        kind: 'number',
        prompt: 'Fill in the missing numerator: 1/2 = □/10.',
        answer: '5',
        hints: [
          { method: 'Line up strips', text: 'Draw a half strip and a same-sized strip split into tenths. Count how many tenths reach the halfway point.' },
          { method: 'Rename the parts', text: 'Work out what you multiply 2 by to get 10. Multiply the numerator by that same number.' },
        ],
        solution: '5. Splitting each half into five equal parts makes 10 parts total. One former half now covers 5 of those parts.',
        alternateSolution: 'Align a half-strip with a same-sized strip split into 10 parts. Count the parts from the start to the halfway mark. Five tenths reach it.',
      },
      {
        kind: 'choice',
        prompt: 'Which fraction is equivalent to 2/6?',
        options: ['1/6', '2/3', '1/3'],
        answer: 2,
        hints: [
          { method: 'Group parts in pairs', text: 'Draw 6 equal boxes and mark the first 2. Join the boxes in pairs and count the larger pieces.' },
          { method: 'Divide both numbers', text: 'Look for a whole number greater than 1 that divides both 2 and 6 exactly.' },
        ],
        solution: 'Draw 6 equal boxes, with the first 2 marked. Pair the boxes to make 3 larger equal parts. One of the 3 parts is marked, so the answer is 1/3.',
        alternateSolution: 'Divide the numerator and denominator of 2/6 by 2. This gives (2 ÷ 2)/(6 ÷ 2) = 1/3.',
      },
    ],
    reflectionHints: [
      { method: 'Align the marks', text: 'Shade 3 fourths and 6 eighths on two same-sized strips. Compare where the shading stops.' },
      { method: 'Split each fourth', text: 'Cut every fourth in two, including the one that is not marked. Recount the marked parts and the total parts.' },
    ],
    reflectionAlternateSolution: 'Line up two strips of equal length. On one, mark 3 of 4 parts. On the other, mark 6 of 8 parts. Both marks end at the same point, so the fractions are equal.',
  },
  'comparing-fractions': {
    problems: [
      {
        kind: 'choice',
        prompt: 'Which fraction is greater, 5/8 or 2/4?',
        options: ['5/8', '2/4', 'They are equal'],
        answer: 0,
        hints: [
          { method: 'Compare with one half', text: 'Two fourths is exactly one half. How many eighths make one half, and how does 5 eighths compare?' },
          { method: 'Use a common denominator', text: 'Split each fourth into two. Rename 2/4 in eighths before comparing.' },
        ],
        solution: '5/8 is greater. Two fourths is exactly 4/8, so 5/8 has one more eighth.',
        alternateSolution: 'Use one half as a benchmark. Two fourths is one half, and 5 marked pieces is more than half of the 8 equal pieces, so 5/8 is greater.',
      },
      {
        kind: 'number',
        prompt: 'One strip has 3/4 marked, and another has 2/3 marked. Rename both in twelfths. How many more twelfths are marked on the first strip?',
        answer: '1',
        hints: [
          { method: 'Rename with multiplication', text: 'Multiply the top and bottom of each fraction by whatever makes its denominator 12. Compare the new numerators.' },
          { method: 'Count on a drawing', text: 'Sketch two strips split into 12 equal boxes. Mark three groups of three on one and two groups of four on the other, then compare.' },
        ],
        solution: 'One more twelfth. Three fourths is 9/12, and two thirds is 8/12.',
        alternateSolution: 'Draw two 12-box strips. Split the first into groups of 3 and mark 3 groups. Split the second into groups of 4 and mark 2 groups. Compare 9 marked boxes with 8: one more box is marked on the first.',
      },
    ],
    reflectionHints: [
      { method: 'Use one half', text: 'Compare each fraction with one half. Think about how many eighths and fourths reach the halfway mark.' },
      { method: 'Rename in eighths', text: 'Split each fourth into two equal pieces, then compare like-sized pieces.' },
    ],
    reflectionAlternateSolution: 'Draw two equal-length strips. Divide one into eighths and mark 3. Divide the other into fourths and mark 2. Starting from the same edge, the fourths’ marking goes farther.',
  },
  'fraction-of-a-number': {
    problems: [
      {
        kind: 'number',
        prompt: 'A box holds 15 pencils. Two thirds of them are blue. How many are blue?',
        answer: '10',
        hints: [
          { method: 'Share and circle', text: 'Deal 15 marks into three equal groups. Circle two whole groups and count the circled marks.' },
          { method: 'Find one third first', text: 'Work out 15 ÷ 3 to find one third. Double that amount to find two thirds.' },
        ],
        solution: '10 blue pencils. One third of 15 is 5, so two thirds is 2 × 5 = 10.',
        alternateSolution: 'Deal 15 dots into three equal rows. Circle two rows and count only the circled dots. You’ll count 10.',
      },
      {
        kind: 'choice',
        prompt: 'Which expression finds 3/4 of 16 crackers?',
        options: ['16 ÷ 3 × 4', '(16 ÷ 4) × 3', '16 − 4 + 3'],
        answer: 1,
        hints: [
          { method: 'Model the groups', text: 'Draw 16 dots in four equal groups. Think about which operations describe making the groups and taking three of them.' },
          { method: 'Read the fraction', text: 'The denominator tells how many groups to make. The numerator tells how many to take.' },
        ],
        solution: '(16 ÷ 4) × 3. Divide the crackers into 4 groups of 4, then take 3 groups to get 12 crackers.',
        alternateSolution: 'Draw 16 marks in a 4-by-4 array. Cross out one row and count the 12 marks in the remaining three rows. Each row has 16 ÷ 4 marks; take three rows to get (16 ÷ 4) × 3.',
      },
    ],
    reflectionHints: [
      { method: 'Use equal rows', text: 'Draw 20 marks in four equal rows. Count the marks in three rows.' },
      { method: 'Find one fourth', text: 'Divide 20 by 4 to get the size of a single group. Multiply that size by 3.' },
    ],
    reflectionAlternateSolution: 'Deal 20 counters into 4 equal rows. There are 5 in each row. Cover one row and count the 15 counters still showing.',
  },
  'order-of-operations': {
    problems: [
      {
        kind: 'number',
        prompt: 'Find the value of 4 + 2 × 5.',
        answer: '14',
        hints: [
          { method: 'Tell a groups story', text: 'Imagine four loose items and two boxes that each hold five. Find the items in the boxes first.' },
          { method: 'Rewrite one operation', text: 'Replace 2 × 5 with its value first. Keep the 4 and the plus sign for the next line.' },
        ],
        solution: '14. Multiply 2 × 5 first, then add 4 to the product 10.',
        alternateSolution: 'Draw four loose dots and two boxes of five dots. Count the 10 dots in the boxes, then the 4 loose ones. The total is 14.',
      },
      {
        kind: 'choice',
        prompt: 'Which expression describes 4 bags if you put 2 red beads and 3 blue beads in each bag?',
        options: ['2 + 3 × 4', '(2 + 3) × 4', '2 × 3 + 4'],
        answer: 1,
        hints: [
          { method: 'Draw one bag', text: 'Draw the two colors inside one bag. The whole bag repeats four times.' },
          { method: 'Read the parentheses', text: 'Find the expression that puts the addition for a single bag together before counting all four bags.' },
        ],
        solution: '(2 + 3) × 4. Add 2 and 3 to count one bag, then multiply the 5 beads per bag by 4 for 20.',
        alternateSolution: 'Sketch four bags and write 2 red and 3 blue inside each one. The picture repeats the whole group (2 + 3) four times, so it matches (2 + 3) × 4.',
      },
    ],
    reflectionHints: [
      { method: 'Tell two groups stories', text: 'In the first expression, five items are loose. In the second, the five are part of each group’s size when combined with two.' },
      { method: 'Circle what happens first', text: 'Circle 2 × 3 in the first expression and 5 + 2 in the second. Replace each circle with its value, then finish.' },
    ],
    reflectionAlternateSolution: 'Draw 3 pairs and 5 loose dots for the first expression. That makes 6 + 5 = 11. For the second, draw 3 groups with 5 red and 2 blue dots in each group. That makes 3 groups of 7, or 21.',
  },
} as const satisfies Record<string, LessonPractice>;

export type MathLessonId = keyof typeof MATH_LESSON_PRACTICE;
export type { CheckedProblem, Hints };
