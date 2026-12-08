import type { Book, PhaseId } from '../types/curriculum';
import { MINI_PATHWAY_IDS } from '../types/pathways';
import { BOOKS } from './books';
import { FLASHCARD_DECKS, type FlashcardDeck } from './flashcards';

export const PATHWAY_WORKSHEETS = {
  'cvc-sound-boxes': 'Tap, Map & Blend',
  'rain-text-evidence': 'Find the Clue in the Text',
  'water-drop-observation': 'Where Did the Drops Come From?',
  'fraction-strips': 'Build and Compare Fraction Strips',
  'kitchen-fraction-practice': 'Name the Kitchen Fractions',
  'kitchen-fraction-challenge': 'Fill the Recipe Orders',
} as const;

export type PathwayWorksheetId = keyof typeof PATHWAY_WORKSHEETS;

export const FRACTION_CHECK_IN = {
  id: 'kitchen-fraction-check-in',
  title: 'Fractions Check-In',
} as const;

type Step = {
  description: string;
  minutes: string;
} & (
  | { kind: 'book'; book: Book }
  | { kind: 'flashcards'; deck: FlashcardDeck }
  | { kind: 'worksheet'; worksheet: PathwayWorksheetId }
  | { kind: 'check-in' }
);

export interface MiniPathway {
  id: string;
  title: string;
  phase: PhaseId;
  goal: string;
  steps: Step[];
}

function findResource<T extends { id: string }>(resources: T[], id: string): T {
  const resource = resources.find((entry) => entry.id === id);
  if (!resource) throw new Error(`Missing mini pathway resource: ${id}`);
  return resource;
}

export const MINI_PATHWAYS: MiniPathway[] = [
  {
    id: MINI_PATHWAY_IDS.cvcWords,
    title: 'CVC Words',
    phase: 2,
    goal: 'Hear, write, and blend the three sounds in consonant-vowel-consonant words like cat, log, and sun.',
    steps: [
      {
        kind: 'flashcards',
        deck: findResource(FLASHCARD_DECKS, 'cvc-phonics'),
        description: 'Say a word that fits each ending, then flip the card to read more words in the family.',
        minutes: '5 min',
      },
      {
        kind: 'worksheet',
        worksheet: 'cvc-sound-boxes',
        description: 'Tap one sound at a time, write a letter in each box, and blend the sounds back into a word.',
        minutes: '8 min',
      },
      {
        kind: 'book',
        book: findResource(BOOKS, 'book-3-sam-and-the-sun'),
        description: 'Sound out sun, hat, bug, and mug as you read, then answer a question about the story.',
        minutes: '8 min',
      },
    ],
  },
  {
    id: MINI_PATHWAY_IDS.readLikeAScientist,
    title: 'Read Like a Scientist',
    phase: 3,
    goal: 'Find evidence in a science book, then make an observation and use it to explain what happened.',
    steps: [
      {
        kind: 'book',
        book: findResource(BOOKS, 'book-6-how-clouds-make-rain'),
        description: 'Follow water from the ocean to the clouds. Look for what happens when water vapor cools.',
        minutes: '5 min',
      },
      {
        kind: 'worksheet',
        worksheet: 'rain-text-evidence',
        description: 'Reread pages 3 and 4 and point to a detail that supports your answer.',
        minutes: '8 min',
      },
      {
        kind: 'worksheet',
        worksheet: 'water-drop-observation',
        description: 'Compare two cups, record where droplets appear, and connect your observation to the book.',
        minutes: '15 min',
      },
    ],
  },
  {
    id: MINI_PATHWAY_IDS.fractionsInTheKitchen,
    title: 'Fractions in the Kitchen',
    phase: 4,
    goal: 'Name equal parts of a whole, then use fraction models to find and explain equivalent fractions.',
    steps: [
      {
        kind: 'book',
        book: findResource(BOOKS, 'p4-fraction-bakery'),
        description: 'Read how the bakery slices food into equal parts and find two ways to serve half a pie.',
        minutes: '8 min',
      },
      {
        kind: 'worksheet',
        worksheet: 'fraction-strips',
        description: 'Line up equal-length strips to compare halves, thirds, quarters, sixths, and eighths.',
        minutes: '8 min',
      },
      {
        kind: 'worksheet',
        worksheet: 'kitchen-fraction-practice',
        description: 'Read and shade fraction models, then compare two ways to name half a tray.',
        minutes: '10 min',
      },
      {
        kind: 'worksheet',
        worksheet: 'kitchen-fraction-challenge',
        description: 'Use the strips to fill recipe orders and explain why two fractions can name the same amount.',
        minutes: '10 min',
      },
      {
        kind: 'check-in',
        description: 'Answer three quick questions about equal parts, fraction names, and comparing models.',
        minutes: '3 min',
      },
    ],
  },
];

export function getPathwayStep(step: Step) {
  switch (step.kind) {
    case 'book':
      return { id: step.book.id, title: step.book.title, format: 'Read' };
    case 'flashcards':
      return { id: `flashcard-${step.deck.id}`, title: step.deck.title, format: 'Practice' };
    case 'worksheet':
      return { id: step.worksheet, title: PATHWAY_WORKSHEETS[step.worksheet], format: 'Printable' };
    case 'check-in':
      return { ...FRACTION_CHECK_IN, format: 'Check-in' };
  }
}
