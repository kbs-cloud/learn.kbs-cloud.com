export type WordSearchDirection =
  | 'right'
  | 'left'
  | 'down'
  | 'up'
  | 'down-right'
  | 'down-left'
  | 'up-right'
  | 'up-left';

export interface PlacedWord {
  word: string;
  start: { r: number; c: number };
  end: { r: number; c: number };
  cells: { r: number; c: number }[];
}

export interface WordSearchResult {
  grid: string[][];
  placedWords: PlacedWord[];
  unplacedWords: string[];
}

interface DirectionVector {
  name: WordSearchDirection;
  dr: number;
  dc: number;
}

const FORWARD_ORTHOGONAL: DirectionVector[] = [
  { name: 'right', dr: 0, dc: 1 },
  { name: 'down', dr: 1, dc: 0 },
];

const BACKWARD_ORTHOGONAL: DirectionVector[] = [
  { name: 'left', dr: 0, dc: -1 },
  { name: 'up', dr: -1, dc: 0 },
];

const FORWARD_DIAGONAL: DirectionVector[] = [
  { name: 'down-right', dr: 1, dc: 1 },
  { name: 'up-right', dr: -1, dc: 1 },
];

const BACKWARD_DIAGONAL: DirectionVector[] = [
  { name: 'down-left', dr: 1, dc: -1 },
  { name: 'up-left', dr: -1, dc: -1 },
];

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const MAX_PLACEMENT_ATTEMPTS = 150;

/**
 * Mulberry32 deterministic PRNG when a numeric seed is provided;
 * falls back to Math.random otherwise.
 */
function createRng(seed?: number): () => number {
  if (seed === undefined) {
    return () => Math.random();
  }
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function getAvailableDirections(
  allowDiagonal: boolean,
  allowBackward: boolean,
): DirectionVector[] {
  const dirs: DirectionVector[] = [...FORWARD_ORTHOGONAL];
  if (allowBackward) {
    dirs.push(...BACKWARD_ORTHOGONAL);
  }
  if (allowDiagonal) {
    dirs.push(...FORWARD_DIAGONAL);
    if (allowBackward) {
      dirs.push(...BACKWARD_DIAGONAL);
    }
  }
  return dirs;
}

function canPlaceWord(
  grid: string[][],
  word: string,
  startR: number,
  startC: number,
  dr: number,
  dc: number,
  size: number,
): boolean {
  const endR = startR + dr * (word.length - 1);
  const endC = startC + dc * (word.length - 1);
  if (endR < 0 || endR >= size || endC < 0 || endC >= size) {
    return false;
  }

  for (let i = 0; i < word.length; i++) {
    const r = startR + dr * i;
    const c = startC + dc * i;
    const existing = grid[r][c];
    if (existing !== '' && existing !== word[i]) {
      return false;
    }
  }
  return true;
}

export function generateWordSearch(options: {
  words: string[];
  size: number;
  allowDiagonal: boolean;
  allowBackward: boolean;
  seed?: number;
}): WordSearchResult {
  const { words, size, allowDiagonal, allowBackward, seed } = options;
  const rng = createRng(seed);

  const grid: string[][] = Array.from({ length: size }, () =>
    Array.from({ length: size }, () => ''),
  );

  // Normalize, deduplicate, filter empty or longer-than-size, sort longest first
  const seen = new Set<string>();
  const normalizedWords: string[] = [];
  for (const raw of words) {
    const clean = raw.toUpperCase().replace(/[^A-Z]/g, '');
    if (clean.length === 0 || clean.length > size || seen.has(clean)) {
      continue;
    }
    seen.add(clean);
    normalizedWords.push(clean);
  }
  normalizedWords.sort((a, b) => b.length - a.length);

  const directions = getAvailableDirections(allowDiagonal, allowBackward);
  const placedWords: PlacedWord[] = [];
  const unplacedWords: string[] = [];

  for (const word of normalizedWords) {
    let placed = false;

    for (let attempt = 0; attempt < MAX_PLACEMENT_ATTEMPTS; attempt++) {
      const dir = directions[Math.floor(rng() * directions.length)];
      const startR = Math.floor(rng() * size);
      const startC = Math.floor(rng() * size);

      if (!canPlaceWord(grid, word, startR, startC, dir.dr, dir.dc, size)) {
        continue;
      }

      const cells: { r: number; c: number }[] = [];
      for (let i = 0; i < word.length; i++) {
        const r = startR + dir.dr * i;
        const c = startC + dir.dc * i;
        grid[r][c] = word[i];
        cells.push({ r, c });
      }

      placedWords.push({
        word,
        start: cells[0],
        end: cells[cells.length - 1],
        cells,
      });
      placed = true;
      break;
    }

    if (!placed) {
      unplacedWords.push(word);
    }
  }

  // Fill remaining empty cells with random uppercase A-Z letters
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (grid[r][c] === '') {
        grid[r][c] = ALPHABET[Math.floor(rng() * ALPHABET.length)];
      }
    }
  }

  return {
    grid,
    placedWords,
    unplacedWords,
  };
}
