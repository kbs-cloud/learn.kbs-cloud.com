export type SudokuDifficulty = 'easy' | 'medium' | 'challenge';

export interface SudokuPuzzle {
  size: 4 | 6;
  boxRows: number;
  boxCols: number;
  puzzle: (number | null)[][];
  solution: number[][];
}

const BASE_4X4: number[][] = [
  [1, 2, 3, 4],
  [3, 4, 1, 2],
  [2, 1, 4, 3],
  [4, 3, 2, 1],
];

const BASE_6X6: number[][] = [
  [1, 2, 3, 4, 5, 6],
  [4, 5, 6, 1, 2, 3],
  [2, 3, 1, 5, 6, 4],
  [5, 6, 4, 2, 3, 1],
  [3, 1, 2, 6, 4, 5],
  [6, 4, 5, 3, 1, 2],
];

const REMOVE_COUNTS: Record<4 | 6, Record<SudokuDifficulty, number>> = {
  4: {
    easy: 6,
    medium: 8,
    challenge: 10,
  },
  6: {
    easy: 14,
    medium: 18,
    challenge: 22,
  },
};

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function buildPermutedOrder(total: number, groupSize: number): number[] {
  const groupCount = total / groupSize;
  const groups = shuffleArray(
    Array.from({ length: groupCount }, (_, g) =>
      shuffleArray(Array.from({ length: groupSize }, (_, offset) => g * groupSize + offset))
    )
  );
  return groups.flat();
}

export function generateSudoku(size: 4 | 6, difficulty: SudokuDifficulty): SudokuPuzzle {
  const boxRows = 2;
  const boxCols = size === 4 ? 2 : 3;
  const base = size === 4 ? BASE_4X4 : BASE_6X6;

  // Permute symbols 1..size
  const symbols = shuffleArray(Array.from({ length: size }, (_, i) => i + 1));
  const rowOrder = buildPermutedOrder(size, boxRows);
  const colOrder = buildPermutedOrder(size, boxCols);

  const solution: number[][] = rowOrder.map((r) =>
    colOrder.map((c) => symbols[base[r][c] - 1])
  );

  const puzzle: (number | null)[][] = solution.map((row) => [...row]);

  const coords: [number, number][] = [];
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      coords.push([r, c]);
    }
  }

  const removeCount = REMOVE_COUNTS[size][difficulty];
  const toRemove = shuffleArray(coords).slice(0, removeCount);
  for (const [r, c] of toRemove) {
    puzzle[r][c] = null;
  }

  return {
    size,
    boxRows,
    boxCols,
    puzzle,
    solution,
  };
}
