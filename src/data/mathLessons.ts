import type { PhaseId } from '../types/curriculum';
import type { MathLessonId } from './mathLessonPractice';

export type LessonVisual =
  | { kind: 'rows'; rows: readonly string[]; description?: string }
  | { kind: 'line'; ticks: readonly string[]; marked: readonly number[] }
  | { kind: 'fractions'; bars: readonly { label: string; parts: number; shaded: number }[] };

type Method = {
  name: string;
  when: string;
  steps: readonly { text: string; visual?: LessonVisual }[];
};

type PracticeLink = { label: string; href: string };

export type MathLesson = {
  id: MathLessonId;
  title: string;
  summary: string;
  problem: string;
  methods: readonly Method[];
  connection: string;
  tryIt: { question: string; answer: string };
  practice: readonly PracticeLink[];
};

function rows(...values: string[]): LessonVisual {
  return { kind: 'rows', rows: values };
}

function line(ticks: readonly string[], ...marked: number[]): LessonVisual {
  return { kind: 'line', ticks, marked };
}

function mathPractice(phase: PhaseId): PracticeLink {
  return { label: `Phase ${phase} math worksheets`, href: `/worksheets?tab=math&phase=${phase}` };
}

const KITCHEN = '/pathways/fractions-in-the-kitchen';
const FRACTION_STRIPS = { label: 'Build and Compare Fraction Strips', href: `${KITCHEN}/fraction-strips` };
const FRACTION_CHECK = { label: 'Fractions Check-In', href: `${KITCHEN}/kitchen-fraction-check-in` };

export const MATH_CHAPTERS: readonly { id: string; title: string; lessons: readonly MathLesson[] }[] = [
  {
    id: 'number-sense',
    title: 'Numbers and place value',
    lessons: [
      {
        id: 'counting',
        title: 'Counting',
        summary: 'Counting tells you how many things are in a group. Give each object one number. The last number you say tells how many there are in all.',
        problem: 'How many buttons are on the table?',
        methods: [
          {
            name: 'Point to one at a time',
            when: 'Try this when the buttons are already laid out in a row.',
            steps: [
              { text: 'Start at one end of the row.', visual: rows('● ● ● ● ● ●') },
              { text: 'Point to the next button each time you say a number. Stop at the last button.', visual: rows('1 · 2 · 3 · 4 · 5 · 6') },
              { text: 'The last number you said was 6. There are 6 buttons.' },
            ],
          },
          {
            name: 'Move and count',
            when: 'Try this when loose objects are scattered or easy to count twice.',
            steps: [
              { text: 'Move one button at a time to a new pile. Say a number each time you move one.', visual: rows('Moved: ● ● ●', 'Waiting: ● ● ●') },
              { text: 'Three are already moved. For the last three, say 4, 5, 6 as you move them.', visual: rows('Moved: ● ● ● ● ● ●', 'Waiting: none') },
              { text: 'The last number was 6, so the pile holds 6 buttons.' },
            ],
          },
        ],
        connection: 'Both methods match one number to one button. You can count the same buttons in a different order and still get 6.',
        tryIt: { question: 'Put 7 small objects on a table. Count them twice, starting at a different object the second time. What stays the same?', answer: 'The total stays 7. Every object gets counted exactly once in either order.' },
        practice: [mathPractice(1)],
      },
      {
        id: 'place-value',
        title: 'Place value',
        summary: 'A digit’s place tells you what it counts. In a whole number, the ones place is on the right and the tens place is just to its left. Ten ones make one ten.',
        problem: 'What do the 3 and the 4 in 34 mean?',
        methods: [
          {
            name: 'Bundle objects into tens',
            when: 'Use bundles to see why the 3 in 34 is worth 30.',
            steps: [
              { text: 'Make a bundle for every 10 sticks. With 34 sticks you can make 3 bundles, with 4 loose sticks left.', visual: rows('[10] [10] [10]', '| | | |') },
              { text: 'Count the bundles by tens: 10, 20, 30. Add the 4 loose sticks.', visual: rows('30 + 4 = 34') },
            ],
          },
          {
            name: 'Read a place-value chart',
            when: 'Use the chart when you already have the number written down.',
            steps: [
              { text: 'Put the rightmost digit, 4, in the ones place. Put 3 in the tens place.', visual: rows('Tens: 3', 'Ones: 4') },
              { text: 'Read this as 3 tens and 4 ones. Write the value of each digit as a sum.', visual: rows('34 = 30 + 4') },
            ],
          },
        ],
        connection: 'The chart records the same bundles you can build with objects. You can trade 1 ten for 10 ones and still have the same total.',
        tryIt: { question: 'What does each digit in 52 count? How could you show 52 with only 4 bundles of ten?', answer: '52 is 5 tens and 2 ones. Trade one bundle for 10 loose ones and you get 4 tens and 12 ones, still 52.' },
        practice: [{ label: 'Use tens in the addition lesson', href: '/math-lessons/addition' }],
      },
    ],
  },
  {
    id: 'addition-and-subtraction',
    title: 'Addition and subtraction',
    lessons: [
      {
        id: 'addition',
        title: 'Addition',
        summary: 'Addition can join two groups or describe an amount growing. The plus sign (+) means add, and the result is called a sum.',
        problem: 'You have 8 counters and get 5 more. How many do you have now?',
        methods: [
          {
            name: 'Count on along a number line',
            when: 'Counting on is handy when you’re adding a small number.',
            steps: [
              { text: 'Start at 8. You already have those 8 counters.', visual: line(['8', '9', '10', '11', '12', '13'], 0) },
              { text: 'Make 5 one-step jumps to the right. The first jump lands on 9 and the fifth lands on 13.', visual: line(['8', '9', '10', '11', '12', '13'], 0, 5) },
              { text: 'Your landing point is the sum. 8 + 5 = 13.' },
            ],
          },
          {
            name: 'Make a ten',
            when: 'Use this shortcut when one of the numbers is close to 10.',
            steps: [
              { text: 'Split 5 into 2 and 3. Use the 2 to turn 8 into 10.', visual: rows('8 + (2 + 3)', '(8 + 2) + 3') },
              { text: 'Add the 3 you still have. 10 + 3 = 13.', visual: rows('10 + 3 = 13') },
            ],
          },
        ],
        connection: 'Making a ten takes the same 5 jumps in bigger chunks: 2 jumps to reach 10, then 3 more to reach 13.',
        tryIt: { question: 'What is 9 + 6? Show how you know.', answer: '15. One way is to split 6 into 1 and 5. First 9 + 1 = 10, then 10 + 5 = 15.' },
        practice: [mathPractice(2), mathPractice(3)],
      },
      {
        id: 'subtraction',
        title: 'Subtraction',
        summary: 'Subtraction can find what’s left after taking away, or how far apart two numbers are. The answer is called the difference.',
        problem: 'You have 13 counters and give away 8. How many are left?',
        methods: [
          {
            name: 'Take away in parts',
            when: 'This method follows the action of giving counters away.',
            steps: [
              { text: 'Split the 8 you’ll give away into 3 and 5. Take away 3 first to reach 10.', visual: rows('13 − 3 = 10') },
              { text: 'You still need to give away 5. Take those away from 10.', visual: rows('10 − 5 = 5') },
              { text: 'You took away 3 + 5 = 8 altogether. Five counters are left.' },
            ],
          },
          {
            name: 'Count up to find the gap',
            when: 'Counting up works well when the two numbers are close.',
            steps: [
              { text: 'Start at 8, the smaller number. Count how far you must go to reach 13.', visual: line(['8', '9', '10', '11', '12', '13'], 0, 5) },
              { text: 'It takes 2 steps to get to 10 and 3 more to get to 13.', visual: rows('8 + 2 = 10', '10 + 3 = 13') },
              { text: 'The gap is 2 + 3 = 5, so 13 − 8 = 5.' },
            ],
          },
        ],
        connection: 'You can check the difference with addition: the 8 given away and the 5 left add back up to 13.',
        tryIt: { question: 'Find 15 − 9. Can you use addition to check?', answer: '6. From 9 it’s 1 step to 10 and 5 more to 15. Check that 9 + 6 = 15.' },
        practice: [mathPractice(2), mathPractice(3)],
      },
      {
        id: 'missing-parts',
        title: 'Finding a missing part',
        summary: 'In an equation with a missing number, use what you know about the other numbers. The equals sign means both sides have the same value.',
        problem: 'Four seats are filled on a bench for 10 people. How many more people fit? 4 + □ = 10.',
        methods: [
          {
            name: 'Draw the whole and fill the part you know',
            when: 'A picture helps when you want to see what the blank stands for.',
            steps: [
              { text: 'Draw 10 spots, one for each seat.', visual: rows('○ ○ ○ ○ ○ ○ ○ ○ ○ ○') },
              { text: 'Fill the 4 occupied spots. Count the spots still open.', visual: rows('● ● ● ● ○ ○ ○ ○ ○ ○') },
              { text: 'There are 6 empty spots. Fit 6 in the blank: 4 + 6 = 10.' },
            ],
          },
          {
            name: 'Use the inverse operation',
            when: 'Use subtraction when the total and one part are already given.',
            steps: [
              { text: 'Start with the whole, 10. Take away the known part, 4.', visual: rows('10 − 4 = 6') },
              { text: 'Put 6 in the blank and check that the two sides match.', visual: rows('4 + 6 = 10') },
            ],
          },
        ],
        connection: 'The 6 empty spots are exactly the part left when you take the 4 occupied seats away from 10.',
        tryIt: { question: 'Find the missing number in 7 + □ = 12. Explain what the blank represents.', answer: '5. The blank is the amount needed to get from 7 to 12. Check that 7 + 5 = 12.' },
        practice: [mathPractice(3)],
      },
    ],
  },
  {
    id: 'multiplication-and-division',
    title: 'Multiplication and division',
    lessons: [
      {
        id: 'multiplication',
        title: 'Multiplication',
        summary: 'Multiplying whole numbers can count equal groups. In 3 × 4, think of 3 groups with 4 in each group. The total is called the product.',
        problem: 'There are 3 trays with 4 muffins on each tray. How many muffins are there?',
        methods: [
          {
            name: 'Add equal groups',
            when: 'Use this when the problem already describes groups.',
            steps: [
              { text: 'Show each tray as a group of 4 muffins.', visual: rows('● ● ● ●', '● ● ● ●', '● ● ● ●') },
              { text: 'Add one 4 for each tray. After the first tray the count is 4, then 8, then 12.', visual: rows('4 + 4 + 4 = 12') },
            ],
          },
          {
            name: 'Read an array',
            when: 'Use rows and columns to see why you can swap the factors.',
            steps: [
              { text: 'Put the muffins in 3 rows with 4 across. Write 3 × 4.', visual: rows('● ● ● ●', '● ● ● ●', '● ● ● ●') },
              { text: 'Read down the columns instead. There are 4 columns with 3 in each, so 4 × 3 also gives 12.', visual: rows('3 + 3 + 3 + 3 = 12') },
            ],
          },
        ],
        connection: 'You’re counting the same muffins whether you count trays, rows, or columns. The groups change shape and the total stays 12.',
        tryIt: { question: 'Draw an array for 2 × 6. What multiplication can you read by counting its columns instead?', answer: '6 × 2. The array has 2 rows of 6 and 6 columns of 2. Both expressions equal 12.' },
        practice: [mathPractice(4), { label: 'Multiplication, Fractions & Logic quiz', href: '/practice-sets?quiz=p4-mult-fractions' }],
      },
      {
        id: 'division',
        title: 'Division',
        summary: 'Division can share a total equally to find the size of each group. It can also find how many groups fit when you know the size of each group.',
        problem: 'Share 12 muffins equally among 3 children. How many does each child get?',
        methods: [
          {
            name: 'Deal one to each person',
            when: 'Act out the problem when you have objects or can draw them.',
            steps: [
              { text: 'Give one muffin to each child. There are 9 muffins left to share.', visual: rows('Ana: ●', 'Ben: ●', 'Cam: ●') },
              { text: 'Keep going around the group until all 12 are shared. Each child has 4.', visual: rows('Ana: ● ● ● ●', 'Ben: ● ● ● ●', 'Cam: ● ● ● ●') },
            ],
          },
          {
            name: 'Find the missing factor',
            when: 'This is quick when you know the related multiplication fact.',
            steps: [
              { text: 'Ask what number fills each of 3 equal groups to give 12 in all.', visual: rows('3 × □ = 12') },
              { text: 'Three groups of 4 give 12, so the missing factor is 4.', visual: rows('3 × 4 = 12', '12 ÷ 3 = 4') },
            ],
          },
        ],
        connection: 'Multiplication lets you check a fair share. If you put 4 back into each of the 3 groups, you recover all 12.',
        tryIt: { question: 'You have 15 stickers and put 3 in each envelope. How many envelopes do you fill?', answer: '5 envelopes. Count groups of 3 until you reach 15, or ask 3 × what number equals 15.' },
        practice: [mathPractice(4)],
      },
    ],
  },
  {
    id: 'fractions',
    title: 'Fractions',
    lessons: [
      {
        id: 'what-is-a-fraction',
        title: 'What is a fraction?',
        summary: 'A fraction describes an amount measured in equal parts. The denominator (bottom number) tells how many equal parts make one whole. The numerator (top number) tells how many of those parts you’re counting.',
        problem: 'What does 3/4 of one whole look like?',
        methods: [
          {
            name: 'Mark parts of a strip',
            when: 'A strip lets you see the marked amount alongside the whole.',
            steps: [
              { text: 'Use one strip as the whole. Divide it into 4 equal parts. Each part is one fourth.', visual: { kind: 'fractions', bars: [{ label: 'Four equal parts', parts: 4, shaded: 0 }] } },
              { text: 'Mark 3 of those parts. Read that as three fourths.', visual: { kind: 'fractions', bars: [{ label: '3/4', parts: 4, shaded: 3 }] } },
            ],
          },
          {
            name: 'Count jumps from zero',
            when: 'A number line shows where the fraction sits as a number.',
            steps: [
              { text: 'The distance from 0 to 1 is one whole. Divide it into 4 equal intervals.', visual: line(['0', '1/4', '2/4', '3/4', '1'], 0, 4) },
              { text: 'Start at 0 and make 3 jumps of one fourth. The third jump lands at 3/4.', visual: line(['0', '1/4', '2/4', '3/4', '1'], 0, 3) },
            ],
          },
        ],
        connection: 'Each fourth is the same-sized piece in the strip and the same-sized jump on the line. In both models you count three fourths.',
        tryIt: { question: 'Draw a strip for 2/5. What does each number tell you to do?', answer: 'Divide the whole strip into 5 equal parts and mark 2. Five counts all the equal parts. Two counts the marked parts.' },
        practice: [{ label: 'Name the Kitchen Fractions', href: `${KITCHEN}/kitchen-fraction-practice` }, FRACTION_CHECK],
      },
      {
        id: 'equivalent-fractions',
        title: 'Equivalent fractions',
        summary: 'Equivalent fractions are different names for the same amount. A picture can show this by comparing equal-sized wholes. Numbers can show it by changing the size of every part in the same way.',
        problem: 'Do 2/3 and 4/6 name the same amount?',
        methods: [
          {
            name: 'Line up fraction strips',
            when: 'Use strips to see what “the same amount” means.',
            steps: [
              { text: 'Make two strips of the same length. Divide one into thirds and the other into sixths.', visual: { kind: 'fractions', bars: [{ label: 'Thirds', parts: 3, shaded: 0 }, { label: 'Sixths', parts: 6, shaded: 0 }] } },
              { text: 'Mark 2 thirds and 4 sixths. The marked parts end at the same spot.', visual: { kind: 'fractions', bars: [{ label: '2/3', parts: 3, shaded: 2 }, { label: '4/6', parts: 6, shaded: 4 }] } },
            ],
          },
          {
            name: 'Split every part equally',
            when: 'Use this to rename a fraction when you don’t have a drawing.',
            steps: [
              { text: 'Split each third into two equal pieces. Three thirds become 6 sixths. The 2 marked thirds become 4 marked sixths.', visual: rows('2 × 2 = 4 marked pieces', '3 × 2 = 6 total pieces') },
              { text: 'The amount stays fixed, so 2/3 = 4/6. As a check, group the sixths in pairs again by dividing both numbers by 2.', visual: rows('4 ÷ 2 = 2', '6 ÷ 2 = 3') },
            ],
          },
        ],
        connection: 'Splitting changes what you call each part and how many pieces you count. It leaves the amount covered by the marks the same.',
        tryIt: { question: 'Is 3/4 equivalent to 6/8? Use a drawing or explain how you’d split each part.', answer: 'Yes. Split each fourth into 2 equal pieces. There are now 8 pieces in all, with 6 marked.' },
        practice: [FRACTION_STRIPS, { label: 'Fill the Recipe Orders', href: `${KITCHEN}/kitchen-fraction-challenge` }],
      },
      {
        id: 'comparing-fractions',
        title: 'Comparing fractions',
        summary: 'To compare fractions, think about how much each covers. When your fractions describe two objects, compare amounts from the same-sized whole. Fractions with the same denominator count pieces of the same size.',
        problem: 'Which is greater, 2/3 or 3/4?',
        methods: [
          {
            name: 'Compare visual lengths',
            when: 'Use strips to see the size of each amount directly.',
            steps: [
              { text: 'Draw two strips of the same length. Mark 2 thirds on the first and 3 fourths on the second.', visual: { kind: 'fractions', bars: [{ label: '2/3', parts: 3, shaded: 2 }, { label: '3/4', parts: 4, shaded: 3 }] } },
              { text: 'Line up the left edges. The 3/4 strip has marks that go farther, so 3/4 is greater.' },
            ],
          },
          {
            name: 'Rename with a common denominator',
            when: 'Use this when the difference is too small to see easily in a sketch.',
            steps: [
              { text: 'Use twelfths because 12 is a multiple of both 3 and 4. Split each third into 4 pieces and each fourth into 3 pieces.', visual: rows('2/3 = 8/12', '3/4 = 9/12') },
              { text: 'Both fractions now count pieces of equal size. Nine twelfths is more than eight twelfths, so 3/4 > 2/3.', visual: { kind: 'fractions', bars: [{ label: '8/12', parts: 12, shaded: 8 }, { label: '9/12', parts: 12, shaded: 9 }] } },
            ],
          },
        ],
        connection: 'A benchmark can be a third route. Both fractions are one piece short of 1. A fourth is a smaller missing piece than a third, so 3/4 is closer to 1.',
        tryIt: { question: 'Which is greater, 3/8 or 2/4? Show how you know using a strip, common denominator, or the benchmark 1/2.', answer: '2/4 is greater. It is exactly one half, or 4/8. Three eighths is one eighth short of one half.' },
        practice: [FRACTION_CHECK, FRACTION_STRIPS],
      },
      {
        id: 'fraction-of-a-number',
        title: 'Finding a fraction of a number',
        summary: 'The whole can be a group of objects. To find a fraction of the group, first split the whole into the number of equal groups named by the denominator. Then take the number of groups named by the numerator.',
        problem: 'What is 2/3 of 12 berries?',
        methods: [
          {
            name: 'Make equal groups and select some',
            when: 'Use this to see exactly which objects belong in your answer.',
            steps: [
              { text: 'Deal 12 berries into 3 equal groups. Each group gets 4 berries.', visual: rows('● ● ● ●', '● ● ● ●', '● ● ● ●') },
              { text: 'Take 2 of the groups. The two chosen groups have 4 + 4 = 8 berries.', visual: rows('Chosen: ● ● ● ●', 'Chosen: ● ● ● ●', 'Left: ○ ○ ○ ○') },
            ],
          },
          {
            name: 'Find one third, then scale up',
            when: 'Use this when the numbers are larger and you can divide them easily.',
            steps: [
              { text: 'Find one third by dividing by the denominator, 3.', visual: rows('12 ÷ 3 = 4') },
              { text: 'Two thirds is twice one third. Multiply 4 by the numerator, 2.', visual: rows('2 × 4 = 8') },
            ],
          },
        ],
        connection: 'Dividing finds the size of one group. Multiplying counts how much is in the groups you take. Those are the same two actions you make with objects.',
        tryIt: { question: 'Find 3/4 of 20. How many objects would be in one of your groups?', answer: 'Each group has 5 because 20 ÷ 4 = 5. Take 3 groups, so 3/4 of 20 is 15.' },
        practice: [mathPractice(5)],
      },
    ],
  },
  {
    id: 'expressions',
    title: 'Expressions',
    lessons: [
      {
        id: 'order-of-operations',
        title: 'Order of operations',
        summary: 'The order of operations tells you how to read an expression and get a consistent result. Work inside parentheses first, then handle exponents, then multiplication and division from left to right, then addition and subtraction from left to right. These examples start with addition and multiplication.',
        problem: 'What is 2 + 3 × 4? How does adding parentheses change it?',
        methods: [
          {
            name: 'Read it as a story',
            when: 'A story helps you see which numbers belong in the equal groups.',
            steps: [
              { text: 'Read 2 + 3 × 4 as 2 loose items plus 3 groups of 4 items.', visual: rows('Loose: ● ●', 'Group: ● ● ● ●', 'Group: ● ● ● ●', 'Group: ● ● ● ●') },
              { text: 'Find the groups’ total first. Add the 2 loose items to 12, giving 14.', visual: rows('2 + 12 = 14') },
            ],
          },
          {
            name: 'Rewrite one step at a time',
            when: 'Writing each step helps you keep track of what you’ve calculated.',
            steps: [
              { text: 'In 2 + 3 × 4, replace the multiplication with its value. Then add.', visual: rows('2 + 3 × 4', '= 2 + 12', '= 14') },
              { text: 'Now try (2 + 3) × 4. The parentheses tell you to add first, then multiply.', visual: rows('(2 + 3) × 4', '= 5 × 4', '= 20') },
            ],
          },
        ],
        connection: 'Without parentheses, the 2 is loose and the 3 counts groups of 4. With parentheses, the 2 and 3 combine into 5 groups of 4.',
        tryIt: { question: 'Find the value of 5 + 2 × 3 and of (5 + 2) × 3. Why are they different?', answer: 'The first is 5 + 6 = 11. The second is 7 × 3 = 21. The parentheses change which operation happens first.' },
        practice: [mathPractice(5)],
      },
    ],
  },
];
