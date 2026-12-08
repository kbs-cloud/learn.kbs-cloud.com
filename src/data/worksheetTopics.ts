import type { PhaseId } from '../types/curriculum';

type WorksheetTopic = {
  tab: 'telling-time' | 'counting-coins' | 'number-tracing' | 'kids-sudoku' | 'maze';
  title: string;
  phases: readonly PhaseId[];
  skills: readonly string[];
  searchText: string;
  gradeSearchText?: Partial<Record<PhaseId, string>>;
};

const onTheHour = 'Read clocks on the hour.';
const mixedCoins = 'Pennies, nickels, dimes, and quarters.';
const makingChange = `${mixedCoins} Count mixed coins up to two dollars and practice making change.`;
const smallSudoku = '4 by 4 puzzle with shapes or numbers.';

export const worksheetTopics: readonly WorksheetTopic[] = [
  {
    tab: 'telling-time',
    title: 'Telling Time',
    phases: [1, 2, 3, 4, 5],
    skills: ['Math & Logic', 'Telling Time'],
    searchText: 'Read analog clocks and draw the hands.',
    gradeSearchText: {
      1: onTheHour,
      2: onTheHour,
      3: 'Read clocks to the half-hour and quarter-hour.',
      4: 'Read clocks in 5-minute intervals.',
      5: 'Read clocks in 1-minute intervals and practice elapsed time.',
    },
  },
  {
    tab: 'counting-coins',
    title: 'Counting Coins',
    phases: [2, 3, 4, 5],
    skills: ['Math & Logic', 'Money'],
    searchText: 'Count US coins and write the total.',
    gradeSearchText: {
      2: 'Pennies and nickels.',
      3: `${mixedCoins} Count mixed coins under one dollar.`,
      4: makingChange,
      5: makingChange,
    },
  },
  {
    tab: 'number-tracing',
    title: 'Number Tracing',
    phases: [1, 2],
    skills: ['Math & Logic', 'Number Recognition', 'Handwriting'],
    searchText: 'Trace and write numbers with optional ten-frame counting helpers.',
    gradeSearchText: { 1: 'Numbers 0 to 9.', 2: 'Numbers 10 to 20.' },
  },
  {
    tab: 'kids-sudoku',
    title: 'Kids Sudoku',
    phases: [2, 3, 4, 5],
    skills: ['Math & Logic', 'Logic'],
    searchText: 'Solve a Sudoku logic puzzle.',
    gradeSearchText: { 2: smallSudoku, 3: smallSudoku, 4: '6 by 6 number puzzle.', 5: '6 by 6 number puzzle.' },
  },
  {
    tab: 'maze',
    title: 'Maze Adventure',
    phases: [1, 2, 3, 4, 5],
    skills: ['Logic', 'Fine Motor Skills'],
    searchText: 'Trace a path through a printable bee, rocket, or puppy maze with an optional solution key.',
  },
];

export function worksheetTopicHref(tab: WorksheetTopic['tab'], phase?: PhaseId) {
  const params = new URLSearchParams({ tab });
  if (phase) params.set('phase', String(phase));
  return '/worksheets?' + params;
}
