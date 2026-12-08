import type { PhaseId } from '../types/curriculum';

type WorksheetTopic = {
  tab: 'telling-time' | 'counting-coins';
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
];

export function worksheetTopicHref(tab: WorksheetTopic['tab'], phase?: PhaseId) {
  const params = new URLSearchParams({ tab });
  if (phase) params.set('phase', String(phase));
  return '/worksheets?' + params;
}
