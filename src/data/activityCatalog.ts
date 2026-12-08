import type { PracticeSet } from '../profiles/practiceSets';
import type { PhaseId } from '../types/curriculum';
import { BOOKS } from './books';
import { CROSSWORD_PACKS } from './crosswordPacks';
import { FLASHCARD_DECKS } from './flashcards';
import { getPathwayStep, MINI_PATHWAYS } from './miniPathways';
import { PHASES } from './phases';
import { QUIZ_PACKS } from './quizPacks';
import { SPELLING_PACKS } from './spellingPacks';
import { WORD_SEARCH_PACKS } from './wordSearchPacks';
import { worksheetTopicHref, worksheetTopics } from './worksheetTopics';
import { mathPracticeTopics, mathWorksheetActivityId } from '../utils/mathGenerator';

export interface ActivityResource {
  id: string;
  title: string;
  href: string;
  kind: 'book' | 'worksheet' | 'word-search' | 'crossword' | 'practice';
  phase: PhaseId | null;
  skills: readonly string[];
  printable: boolean;
  completionId?: string;
  readingLevel?: string;
  searchText?: string;
}

const pathwaySkills: Record<string, string[]> = {
  'cvc-words': ['Reading', 'Phonics', 'CVC Words'],
  'read-like-a-scientist': ['Nature & Science', 'Text Evidence', 'Observation'],
  'fractions-in-the-kitchen': ['Math & Logic', 'Fractions'],
};

const flashcardSkills: Record<string, readonly string[]> = {
  'alphabet-az': ['Recall', 'Reading', 'Letter Recognition'],
  'sight-words': ['Recall', 'Reading', 'Sight Words'],
  'cvc-phonics': pathwaySkills['cvc-words'],
  'shapes-colors': ['Recall', 'Math & Logic', 'Shapes'],
};

const scienceCategories = new Set([
  'Animals', 'Astronomy', 'Earth Science', 'Ecosystems', 'Health & Nutrition',
  'Life Science', 'Marine Life', 'Nature', 'Physical Science', 'Prehistoric Life',
  'Science', 'Science & Tech',
]);
const socialStudiesCategories = new Set(['Community', 'Geography', 'World & History', 'World History']);

function categorySkills(category: string) {
  if (category === 'Phonics' || category === 'Sight Words') return [category, 'Reading'];
  if (scienceCategories.has(category)) return [category, 'Nature & Science'];
  if (socialStudiesCategories.has(category)) return [category, 'Social Studies'];
  return [category];
}

const skillsByBook = new Map<string, string[]>();
for (const pathway of MINI_PATHWAYS) {
  for (const step of pathway.steps) {
    if (step.kind !== 'book') continue;
    const skills = [...(skillsByBook.get(step.book.id) ?? []), ...(pathwaySkills[pathway.id] ?? [])];
    skillsByBook.set(step.book.id, skills);
  }
}

export const ACTIVITIES: ActivityResource[] = [
  ...MINI_PATHWAYS.flatMap((pathway) => pathway.steps.flatMap((step): ActivityResource[] => {
    if (step.kind !== 'worksheet' && step.kind !== 'check-in') return [];
    const { id, title } = getPathwayStep(step);
    return [{
      id, title, completionId: id,
      kind: step.kind === 'worksheet' ? 'worksheet' : 'practice', phase: pathway.phase, printable: true,
      href: `/pathways/${pathway.id}/${id}`,
      skills: [...(pathwaySkills[pathway.id] ?? []), ...(id === 'rain-text-evidence' ? ['Reading'] : [])],
      searchText: step.description,
    }];
  })),
  ...BOOKS.map((book): ActivityResource => ({
    id: book.id, title: book.title, completionId: book.id,
    kind: 'book', phase: book.phase, printable: true, readingLevel: book.readingLevel,
    href: `/books/${book.slug}`,
    skills: [...new Set(['Reading', 'Reading Comprehension', ...categorySkills(book.category), ...(skillsByBook.get(book.id) ?? [])])],
    searchText: [book.subtitle, book.description, ...book.vocabulary.map(({ word }) => word)].join(' '),
  })),
  ...WORD_SEARCH_PACKS.map((pack): ActivityResource => ({
    id: pack.id, title: pack.title, completionId: pack.id,
    kind: 'word-search', phase: pack.phase, printable: true,
    href: `/word-search?pack=${pack.id}`,
    skills: [...new Set(['Vocabulary', ...categorySkills(pack.category)])], searchText: pack.words.join(' '),
  })),
  ...CROSSWORD_PACKS.map((pack): ActivityResource => ({
    id: pack.id, title: pack.title, completionId: pack.id,
    kind: 'crossword', phase: pack.phase, printable: true,
    href: `/crosswords?pack=${pack.id}`,
    skills: [...new Set(['Vocabulary', ...categorySkills(pack.category)])], searchText: pack.description,
  })),
  ...FLASHCARD_DECKS.map((deck): ActivityResource => {
    const id = `flashcard-${deck.id}`;
    return {
      id, title: deck.title, completionId: id,
      kind: 'practice', phase: deck.phase, printable: false,
      href: `/practice-sets?deck=${deck.id}`,
      skills: flashcardSkills[deck.id] ?? ['Recall'],
      searchText: deck.description,
    };
  }),
  ...SPELLING_PACKS.map((pack): ActivityResource => ({
    id: `spelling-${pack.id}`, title: pack.title, completionId: `spelling-${pack.id}`,
    kind: 'practice', phase: pack.phase, printable: false,
    href: `/practice-sets?spelling=${pack.id}`,
    skills: ['Spelling', ...categorySkills(pack.category)], searchText: pack.description,
  })),
  ...QUIZ_PACKS.map((pack): ActivityResource => ({
    id: `quiz-${pack.id}`, title: pack.title, completionId: `quiz-${pack.id}`,
    kind: 'practice', phase: pack.phase, printable: false,
    href: `/practice-sets?quiz=${pack.id}`,
    skills: [...new Set([...categorySkills(pack.category), ...(pack.skills ?? [])])], searchText: 'Quiz ' + pack.description,
  })),
  ...PHASES.flatMap((phase): ActivityResource[] => {
    const base = `/worksheets?tab=math&phase=${phase.id}`;
    return [
      {
        id: mathWorksheetActivityId(phase.id), title: `${phase.gradeRange} Math Practice`,
        kind: 'worksheet', phase: phase.id, printable: true,
        href: base,
        skills: phase.id === 1 ? ['Math & Logic', 'Counting', 'Number Recognition'] : ['Math & Logic'],
      },
      ...mathPracticeTopics[phase.id].map((topic): ActivityResource => ({
        id: mathWorksheetActivityId(phase.id, topic.id), title: `${topic.label} Practice`,
        kind: 'worksheet', phase: phase.id, printable: true,
        href: `${base}&focus=${topic.id}`,
        skills: ['Math & Logic', topic.label],
      })),
    ];
  }),
  ...worksheetTopics.flatMap(topic => topic.phases.map((phase): ActivityResource => ({
    id: `worksheet-${topic.tab}-${phase}`,
    title: topic.title,
    phase,
    kind: 'worksheet',
    printable: true,
    href: worksheetTopicHref(topic.tab, phase),
    skills: topic.skills,
    searchText: [topic.searchText, topic.gradeSearchText?.[phase]].filter(Boolean).join(' '),
  }))),
  {
    id: 'worksheet-handwriting', title: 'Handwriting & Tracing',
    kind: 'worksheet', phase: 1, printable: true,
    href: '/worksheets?tab=handwriting', skills: ['Reading', 'Handwriting', 'Letter Recognition'],
  },
  {
    id: 'worksheet-shapes', title: 'Shapes & Patterns',
    kind: 'worksheet', phase: 1, printable: true,
    href: '/worksheets?tab=shapes', skills: ['Math & Logic', 'Shapes', 'Patterns'],
  },
  ...FLASHCARD_DECKS.map((deck): ActivityResource => ({
    id: `worksheet-flashcards-${deck.id}`, title: `Cut-Out Flashcards: ${deck.title}`,
    kind: 'worksheet', phase: deck.phase, printable: true,
    href: `/worksheets?tab=flashcards&deck=${deck.id}`,
    skills: flashcardSkills[deck.id] ?? ['Recall'],
  })),
];

export function getActivities(practiceSets: readonly PracticeSet[]): ActivityResource[] {
  return [
    ...practiceSets.map((set): ActivityResource => ({
      id: `spelling-${set.id}`, title: set.title, completionId: `spelling-${set.id}`,
      kind: 'practice', phase: set.phase, printable: false,
      href: `/practice-sets?set=${encodeURIComponent(set.id)}`,
      skills: ['Spelling', 'Saved Practice'], searchText: set.words.join(' '),
    })),
    ...ACTIVITIES,
  ];
}
