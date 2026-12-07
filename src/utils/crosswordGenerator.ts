export interface CrosswordClue {
  number: number;
  word: string;
  clue: string;
  row: number;
  col: number;
  direction: 'across' | 'down';
}

export interface CrosswordResult {
  rows: number;
  cols: number;
  grid: (string | null)[][];
  cellNumbers: (number | null)[][];
  acrossClues: CrosswordClue[];
  downClues: CrosswordClue[];
  unplacedWords: string[];
}

interface NormalizedEntry {
  word: string;
  clue: string;
}

interface PlacedEntry {
  word: string;
  clue: string;
  row: number;
  col: number;
  direction: 'across' | 'down';
}

interface CandidatePlacement {
  row: number;
  col: number;
  direction: 'across' | 'down';
  intersections: number;
  score: number;
}

function cellKey(r: number, c: number): string {
  return `${r},${c}`;
}

function evaluatePlacement(
  gridMap: Map<string, string>,
  word: string,
  startR: number,
  startC: number,
  direction: 'across' | 'down',
  minR: number,
  maxR: number,
  minC: number,
  maxC: number,
): CandidatePlacement | null {
  const dr = direction === 'down' ? 1 : 0;
  const dc = direction === 'across' ? 1 : 0;
  const perpDr = direction === 'across' ? 1 : 0;
  const perpDc = direction === 'down' ? 1 : 0;

  // (b) Cells immediately before start and immediately after end must be empty
  const beforeKey = cellKey(startR - dr, startC - dc);
  const afterKey = cellKey(startR + dr * word.length, startC + dc * word.length);
  if (gridMap.has(beforeKey) || gridMap.has(afterKey)) {
    return null;
  }

  let intersections = 0;

  for (let i = 0; i < word.length; i++) {
    const r = startR + dr * i;
    const c = startC + dc * i;
    const key = cellKey(r, c);
    const existing = gridMap.get(key);

    if (existing !== undefined) {
      // (a) No letter conflicts
      if (existing !== word[i]) {
        return null;
      }
      intersections++;
    } else {
      // (c) Perpendicular neighbors of non-intersecting cells must be empty
      const p1 = cellKey(r + perpDr, c + perpDc);
      const p2 = cellKey(r - perpDr, c - perpDc);
      if (gridMap.has(p1) || gridMap.has(p2)) {
        return null;
      }
    }
  }

  if (intersections === 0 || intersections === word.length) {
    return null;
  }

  const endR = startR + dr * (word.length - 1);
  const endC = startC + dc * (word.length - 1);
  const newMinR = Math.min(minR, startR, endR);
  const newMaxR = Math.max(maxR, startR, endR);
  const newMinC = Math.min(minC, startC, endC);
  const newMaxC = Math.max(maxC, startC, endC);

  const height = newMaxR - newMinR + 1;
  const width = newMaxC - newMinC + 1;
  const area = height * width;
  const aspectPenalty = Math.abs(height - width) * 2;

  const score = intersections * 100 - area - aspectPenalty;

  return {
    row: startR,
    col: startC,
    direction,
    intersections,
    score,
  };
}

function findBestPlacement(
  gridMap: Map<string, string>,
  letterPositions: Map<string, { r: number; c: number }[]>,
  word: string,
  minR: number,
  maxR: number,
  minC: number,
  maxC: number,
): CandidatePlacement | null {
  let best: CandidatePlacement | null = null;
  const tried = new Set<string>();

  for (let i = 0; i < word.length; i++) {
    const positions = letterPositions.get(word[i]);
    if (!positions) continue;

    for (const pos of positions) {
      const candidates: { r: number; c: number; dir: 'across' | 'down' }[] = [
        { r: pos.r, c: pos.c - i, dir: 'across' },
        { r: pos.r - i, c: pos.c, dir: 'down' },
      ];

      for (const cand of candidates) {
        const sig = `${cand.dir}:${cand.r},${cand.c}`;
        if (tried.has(sig)) continue;
        tried.add(sig);

        const evaluated = evaluatePlacement(
          gridMap,
          word,
          cand.r,
          cand.c,
          cand.dir,
          minR,
          maxR,
          minC,
          maxC,
        );

        if (evaluated && (!best || evaluated.score > best.score)) {
          best = evaluated;
        }
      }
    }
  }

  return best;
}

export function generateCrossword(
  entries: { word: string; clue: string }[],
): CrosswordResult {
  // Normalize, filter length >= 2, deduplicate, sort by length descending
  const seen = new Set<string>();
  const normalized: NormalizedEntry[] = [];

  for (const entry of entries) {
    const clean = entry.word.toUpperCase().replace(/[^A-Z]/g, '');
    if (clean.length < 2 || seen.has(clean)) {
      continue;
    }
    seen.add(clean);
    normalized.push({ word: clean, clue: entry.clue });
  }

  normalized.sort((a, b) => b.word.length - a.word.length);

  if (normalized.length === 0) {
    return {
      rows: 0,
      cols: 0,
      grid: [],
      cellNumbers: [],
      acrossClues: [],
      downClues: [],
      unplacedWords: [],
    };
  }

  const gridMap = new Map<string, string>();
  const letterPositions = new Map<string, { r: number; c: number }[]>();
  const placed: PlacedEntry[] = [];

  let minR = 0;
  let maxR = 0;
  let minC = 0;
  let maxC = 0;

  const placeOnGrid = (
    entry: NormalizedEntry,
    startR: number,
    startC: number,
    direction: 'across' | 'down',
  ) => {
    const dr = direction === 'down' ? 1 : 0;
    const dc = direction === 'across' ? 1 : 0;

    for (let i = 0; i < entry.word.length; i++) {
      const r = startR + dr * i;
      const c = startC + dc * i;
      const key = cellKey(r, c);
      const ch = entry.word[i];

      if (!gridMap.has(key)) {
        gridMap.set(key, ch);
        const list = letterPositions.get(ch) ?? [];
        list.push({ r, c });
        letterPositions.set(ch, list);
      }

      minR = Math.min(minR, r);
      maxR = Math.max(maxR, r);
      minC = Math.min(minC, c);
      maxC = Math.max(maxC, c);
    }

    placed.push({
      word: entry.word,
      clue: entry.clue,
      row: startR,
      col: startC,
      direction,
    });
  };

  // Place first word horizontally at (0, 0)
  placeOnGrid(normalized[0], 0, 0, 'across');

  // Greedy placement with a second pass for any deferred words
  let remaining = normalized.slice(1);
  for (let pass = 0; pass < 2 && remaining.length > 0; pass++) {
    const nextRemaining: NormalizedEntry[] = [];
    let placedAnyInPass = false;

    for (const entry of remaining) {
      const best = findBestPlacement(
        gridMap,
        letterPositions,
        entry.word,
        minR,
        maxR,
        minC,
        maxC,
      );

      if (best) {
        placeOnGrid(entry, best.row, best.col, best.direction);
        placedAnyInPass = true;
      } else {
        nextRemaining.push(entry);
      }
    }

    remaining = nextRemaining;
    if (!placedAnyInPass) break;
  }

  const unplacedWords = remaining.map((e) => e.word);

  // Trim bounding box to minimal rows x cols
  const rows = maxR - minR + 1;
  const cols = maxC - minC + 1;

  const grid: (string | null)[][] = Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => null),
  );
  const cellNumbers: (number | null)[][] = Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => null),
  );

  for (const [key, ch] of gridMap.entries()) {
    const [rStr, cStr] = key.split(',');
    const r = Number(rStr) - minR;
    const c = Number(cStr) - minC;
    grid[r][c] = ch;
  }

  // Build lookup maps for placed words shifted to trimmed coordinates
  const acrossMap = new Map<string, PlacedEntry>();
  const downMap = new Map<string, PlacedEntry>();

  for (const p of placed) {
    const shifted: PlacedEntry = {
      ...p,
      row: p.row - minR,
      col: p.col - minC,
    };
    const key = cellKey(shifted.row, shifted.col);
    if (shifted.direction === 'across') {
      acrossMap.set(key, shifted);
    } else {
      downMap.set(key, shifted);
    }
  }

  // Assign standard crossword clue numbers scanning top-to-bottom, left-to-right
  const acrossClues: CrosswordClue[] = [];
  const downClues: CrosswordClue[] = [];
  let nextNumber = 1;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === null) continue;

      const startsAcross =
        (c === 0 || grid[r][c - 1] === null) &&
        c + 1 < cols &&
        grid[r][c + 1] !== null;
      const startsDown =
        (r === 0 || grid[r - 1][c] === null) &&
        r + 1 < rows &&
        grid[r + 1][c] !== null;

      if (!startsAcross && !startsDown) continue;

      const num = nextNumber++;
      cellNumbers[r][c] = num;
      const key = cellKey(r, c);

      if (startsAcross) {
        const entry = acrossMap.get(key);
        if (entry) {
          acrossClues.push({
            number: num,
            word: entry.word,
            clue: entry.clue,
            row: r,
            col: c,
            direction: 'across',
          });
        }
      }

      if (startsDown) {
        const entry = downMap.get(key);
        if (entry) {
          downClues.push({
            number: num,
            word: entry.word,
            clue: entry.clue,
            row: r,
            col: c,
            direction: 'down',
          });
        }
      }
    }
  }

  return {
    rows,
    cols,
    grid,
    cellNumbers,
    acrossClues,
    downClues,
    unplacedWords,
  };
}
