export type PhaseId = 1 | 2 | 3 | 4 | 5;

export interface PhaseInfo {
  id: PhaseId;
  name: string;
  shortName: string;
  ageRange: string;
  gradeRange: string;
  color: string;
  bgClass: string;
  borderClass: string;
  badgeClass: string;
  description: string;
  skills: string[];
  readingLevel: string;
}

export type BookCategory =
  | 'Phonics'
  | 'Stories'
  | 'Nature & Science'
  | 'Math & Logic'
  | 'World & History';

export interface BookPage {
  pageNumber: number;
  text: string;
  illustrationKey: string;
  caption?: string;
  highlightWords?: string[];
}

export interface Book {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  phase: PhaseId;
  readingLevel: string;
  category: BookCategory;
  ageRange: string;
  readMinutes: number;
  description: string;
  coverIllustrationKey: string;
  accentColor: string;
  vocabulary: { word: string; definition: string }[];
  comprehensionQuestions: string[];
  pages: BookPage[];
}

export interface WordSearchPack {
  id: string;
  title: string;
  phase: PhaseId;
  category: string;
  gridSize: number;
  allowDiagonal: boolean;
  allowBackward: boolean;
  words: string[];
}

export interface CrosswordPack {
  id: string;
  title: string;
  phase: PhaseId;
  category: string;
  description: string;
  entries: { word: string; clue: string }[];
}

export interface SpellingWord {
  word: string;
  hint: string;
  sentence: string;
}

export interface SpellingPack {
  id: string;
  title: string;
  phase: PhaseId;
  category: string;
  description: string;
  words: SpellingWord[];
}

export interface QuizQuestion {
  prompt: string;
  choices: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuizPack {
  id: string;
  title: string;
  phase: PhaseId;
  category: string;
  description: string;
  skills?: readonly string[];
  questions: QuizQuestion[];
}
