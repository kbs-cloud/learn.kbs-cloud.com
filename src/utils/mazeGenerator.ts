export interface MazeCell {
  top: boolean;
  right: boolean;
  bottom: boolean;
  left: boolean;
}

export interface MazeData {
  size: number;
  cells: MazeCell[][];
  /** Coordinates in [row, col] order from (0, 0) to (size - 1, size - 1). */
  solutionPath: [number, number][];
}

interface Direction {
  dr: number;
  dc: number;
  wall: keyof MazeCell;
  opposite: keyof MazeCell;
}

const DIRECTIONS: Direction[] = [
  { dr: -1, dc: 0, wall: 'top', opposite: 'bottom' },
  { dr: 0, dc: 1, wall: 'right', opposite: 'left' },
  { dr: 1, dc: 0, wall: 'bottom', opposite: 'top' },
  { dr: 0, dc: -1, wall: 'left', opposite: 'right' },
];

export function generateMaze(size: number): MazeData {
  const cells: MazeCell[][] = Array.from({ length: size }, () =>
    Array.from({ length: size }, () => ({
      top: true,
      right: true,
      bottom: true,
      left: true,
    }))
  );

  const visited: boolean[][] = Array.from({ length: size }, () =>
    Array.from({ length: size }, () => false)
  );

  // Iterative DFS backtracker starting at (0, 0)
  const stack: [number, number][] = [[0, 0]];
  visited[0][0] = true;

  while (stack.length > 0) {
    const [r, c] = stack[stack.length - 1];
    const unvisitedNeighbors: { nr: number; nc: number; dir: Direction }[] = [];

    for (const dir of DIRECTIONS) {
      const nr = r + dir.dr;
      const nc = c + dir.dc;
      if (nr >= 0 && nr < size && nc >= 0 && nc < size && !visited[nr][nc]) {
        unvisitedNeighbors.push({ nr, nc, dir });
      }
    }

    if (unvisitedNeighbors.length === 0) {
      stack.pop();
      continue;
    }

    const pick =
      unvisitedNeighbors[Math.floor(Math.random() * unvisitedNeighbors.length)];
    cells[r][c][pick.dir.wall] = false;
    cells[pick.nr][pick.nc][pick.dir.opposite] = false;
    visited[pick.nr][pick.nc] = true;
    stack.push([pick.nr, pick.nc]);
  }

  // Open outer entrance at (0, 0) and exit at (size - 1, size - 1)
  cells[0][0].left = false;
  cells[size - 1][size - 1].right = false;

  // BFS from (0, 0) to (size - 1, size - 1) for shortest solution path
  const solutionPath = findShortestPath(cells, size);

  return {
    size,
    cells,
    solutionPath,
  };
}

function findShortestPath(cells: MazeCell[][], size: number): [number, number][] {
  const bfsVisited: boolean[][] = Array.from({ length: size }, () =>
    Array.from({ length: size }, () => false)
  );
  const parent: ([number, number] | null)[][] = Array.from({ length: size }, () =>
    Array.from({ length: size }, () => null)
  );

  const queue: [number, number][] = [[0, 0]];
  bfsVisited[0][0] = true;
  let head = 0;

  while (head < queue.length) {
    const [r, c] = queue[head++];
    if (r === size - 1 && c === size - 1) {
      break;
    }

    for (const dir of DIRECTIONS) {
      if (cells[r][c][dir.wall]) continue;
      const nr = r + dir.dr;
      const nc = c + dir.dc;
      if (nr >= 0 && nr < size && nc >= 0 && nc < size && !bfsVisited[nr][nc]) {
        bfsVisited[nr][nc] = true;
        parent[nr][nc] = [r, c];
        queue.push([nr, nc]);
      }
    }
  }

  const path: [number, number][] = [];
  let curr: [number, number] | null = [size - 1, size - 1];
  while (curr !== null) {
    path.push(curr);
    curr = parent[curr[0]][curr[1]];
  }
  path.reverse();
  return path;
}
