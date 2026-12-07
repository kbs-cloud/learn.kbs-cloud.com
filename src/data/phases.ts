import type { PhaseInfo, PhaseId } from '../types/curriculum';

export const PHASES: PhaseInfo[] = [
  {
    id: 1,
    name: 'Little Explorers',
    shortName: 'Phase 1',
    ageRange: 'Ages 3–4',
    gradeRange: 'Pre-K',
    readingLevel: 'Level A–B',
    color: '#E85D4A',
    bgClass: 'bg-rose-50',
    borderClass: 'border-rose-200',
    badgeClass: 'bg-rose-100 text-rose-800 border-rose-200',
    description:
      'Foundational letter recognition, colors, shapes, counting 1–10, and one-line picture stories.',
    skills: [
      'Uppercase & lowercase letter tracing',
      'Counting objects 1 to 10',
      'Colors, basic shapes & patterns',
      '1-sentence picture book reading',
    ],
  },
  {
    id: 2,
    name: 'Early Readers',
    shortName: 'Phase 2',
    ageRange: 'Ages 4–5',
    gradeRange: 'Kindergarten',
    readingLevel: 'Level C–E',
    color: '#E9A825',
    bgClass: 'bg-amber-50',
    borderClass: 'border-amber-200',
    badgeClass: 'bg-amber-100 text-amber-900 border-amber-200',
    description:
      'CVC phonics, high-frequency sight words, addition within 10, and starter word searches.',
    skills: [
      'CVC phonics & rhyming families',
      'Pre-K & Kindergarten sight words',
      'Addition & subtraction within 10',
      'Simple horizontal & vertical word searches',
    ],
  },
  {
    id: 3,
    name: 'Growing Readers',
    shortName: 'Phase 3',
    ageRange: 'Ages 6–7',
    gradeRange: 'Grades 1–2',
    readingLevel: 'Level F–J',
    color: '#2A9D8F',
    bgClass: 'bg-teal-50',
    borderClass: 'border-teal-200',
    badgeClass: 'bg-teal-100 text-teal-900 border-teal-200',
    description:
      'Multi-sentence stories, nature science readers, math within 20, and mini crosswords.',
    skills: [
      'Reading comprehension & vocabulary',
      'Addition & subtraction within 20',
      'Diagonal word search puzzles',
      'Beginner mini crossword puzzles',
    ],
  },
  {
    id: 4,
    name: 'Confident Learners',
    shortName: 'Phase 4',
    ageRange: 'Ages 8–9',
    gradeRange: 'Grades 3–4',
    readingLevel: 'Level K–P',
    color: '#3B82F6',
    bgClass: 'bg-blue-50',
    borderClass: 'border-blue-200',
    badgeClass: 'bg-blue-100 text-blue-900 border-blue-200',
    description:
      'Chapter-style stories, solar system & science non-fiction, multiplication/division, and themed crosswords.',
    skills: [
      'Longer fiction & non-fiction texts',
      'Multiplication & division facts',
      'Multi-directional word searches',
      'Themed knowledge crosswords',
    ],
  },
  {
    id: 5,
    name: 'Independent Thinkers',
    shortName: 'Phase 5',
    ageRange: 'Ages 10–12',
    gradeRange: 'Grades 5–6',
    readingLevel: 'Level Q–T',
    color: '#7C3AED',
    bgClass: 'bg-violet-50',
    borderClass: 'border-violet-200',
    badgeClass: 'bg-violet-100 text-violet-900 border-violet-200',
    description:
      'Rich historical & ecosystem non-fiction, multi-digit math & fractions, and challenging crosswords.',
    skills: [
      'Critical reading & academic vocabulary',
      'Multi-digit arithmetic & order of operations',
      'Complex 15×15 word searches',
      'Challenging geography, science & grammar crosswords',
    ],
  },
];

export const PHASE_MAP: Record<PhaseId, PhaseInfo> = PHASES.reduce(
  (acc, phase) => {
    acc[phase.id] = phase;
    return acc;
  },
  {} as Record<PhaseId, PhaseInfo>,
);
