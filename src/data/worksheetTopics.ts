import type { PhaseId } from '../types/curriculum';

type WorksheetTopic = {
  tab: 'telling-time' | 'counting-coins' | 'number-tracing' | 'kids-sudoku' | 'maze';
  title: string;
  phases: readonly PhaseId[];
  skills: readonly string[];
  searchText: string;
};

export const worksheetTopics: readonly WorksheetTopic[] = [
  {
    tab: 'telling-time',
    title: 'Telling Time',
    phases: [1, 2, 3, 4, 5],
    skills: ['Math & Logic', 'Telling Time'],
    searchText: 'Read analog clocks, draw the hands, and practice elapsed time.',
  },
  {
    tab: 'counting-coins',
    title: 'Counting Coins',
    phases: [2, 3, 4, 5],
    skills: ['Math & Logic', 'Money'],
    searchText: 'Count US pennies, nickels, dimes, and quarters. Practice making change at higher levels.',
  },
  {
    tab: 'number-tracing',
    title: 'Number Tracing',
    phases: [1, 2],
    skills: ['Math & Logic', 'Number Recognition', 'Handwriting'],
    searchText: 'Trace and write the numbers 0 to 20 with optional ten-frame counting helpers.',
  },
  {
    tab: 'kids-sudoku',
    title: 'Kids Sudoku',
    phases: [2, 3, 4, 5],
    skills: ['Math & Logic', 'Logic'],
    searchText: 'Solve a 4 by 4 or 6 by 6 logic puzzle. The smaller grid can use shapes or numbers.',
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
