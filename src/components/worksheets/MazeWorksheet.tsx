import { useState } from 'react';
import { usePageTitle } from '../../hooks/usePageTitle';
import {
  Eye,
  EyeOff,
  Printer,
  RefreshCw,
} from 'lucide-react';
import { PrintableSheetHeader } from './PrintableSheetHeader';
import { PhaseId } from '../../types/curriculum';
import { generateMaze, MazeData } from '../../utils/mazeGenerator';

type MazeSize = 7 | 11 | 15;
type MazeTheme = 'bee' | 'rocket' | 'puppy';

const SIZE_OPTIONS: { value: MazeSize; label: string }[] = [
  { value: 7, label: 'Small 7×7' },
  { value: 11, label: 'Medium 11×11' },
  { value: 15, label: 'Large 15×15' },
];

const THEME_CONFIG: Record<
  MazeTheme,
  {
    label: string;
    startLabel: string;
    finishLabel: string;
    prompt: string;
  }
> = {
  bee: {
    label: 'Bee → Flower',
    startLabel: 'Bee',
    finishLabel: 'Flower',
    prompt: 'Help the busy bee find the path through the maze to reach the flower!',
  },
  rocket: {
    label: 'Rocket → Planet',
    startLabel: 'Rocket',
    finishLabel: 'Planet',
    prompt: 'Guide the space rocket through the maze to land safely on the planet!',
  },
  puppy: {
    label: 'Puppy → Bone',
    startLabel: 'Puppy',
    finishLabel: 'Bone',
    prompt: 'Help the playful puppy navigate the maze to find its tasty bone!',
  },
};

function ThemeIcon({
  theme,
  role,
  x,
  y,
  size,
}: {
  theme: MazeTheme;
  role: 'start' | 'finish';
  x: number;
  y: number;
  size: number;
}) {
  const s = size * 0.72;
  const ox = x + (size - s) / 2;
  const oy = y + (size - s) / 2;

  return (
    <g transform={`translate(${ox}, ${oy})`}>
      <svg
        width={s}
        height={s}
        viewBox="0 0 24 24"
        fill="none"
        stroke="#1e293b"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {theme === 'bee' && role === 'start' && (
          <>
            {/* Bee */}
            <ellipse cx="12" cy="13" rx="6" ry="5" fill="#f1f5f9" />
            <path d="M9.5 8.5c-1.5-2.5-4.5-2-4.5.5 0 2 2.5 2.5 4.5 1.5" fill="#ffffff" />
            <path d="M14.5 8.5c1.5-2.5 4.5-2 4.5.5 0 2-2.5 2.5-4.5 1.5" fill="#ffffff" />
            <line x1="10" y1="8.3" x2="10" y2="17.7" />
            <line x1="14" y1="8.3" x2="14" y2="17.7" />
            <circle cx="7.5" cy="12.5" r="0.7" fill="#1e293b" />
          </>
        )}
        {theme === 'bee' && role === 'finish' && (
          <>
            {/* Flower */}
            <circle cx="12" cy="6.5" r="2.5" fill="#f1f5f9" />
            <circle cx="17.2" cy="10.3" r="2.5" fill="#f1f5f9" />
            <circle cx="15.2" cy="16.5" r="2.5" fill="#f1f5f9" />
            <circle cx="8.8" cy="16.5" r="2.5" fill="#f1f5f9" />
            <circle cx="6.8" cy="10.3" r="2.5" fill="#f1f5f9" />
            <circle cx="12" cy="12" r="2.8" fill="#cbd5e1" />
          </>
        )}
        {theme === 'rocket' && role === 'start' && (
          <>
            {/* Rocket */}
            <path d="M12 2.5c3 2.8 4.5 6.5 4.5 11.5h-9c0-5 1.5-8.7 4.5-11.5z" fill="#f1f5f9" />
            <circle cx="12" cy="10" r="1.8" fill="#ffffff" />
            <path d="M7.5 12.5L4.5 16h3" />
            <path d="M16.5 12.5L19.5 16h-3" />
            <path d="M10 14l2 5 2-5" />
          </>
        )}
        {theme === 'rocket' && role === 'finish' && (
          <>
            {/* Ringed Planet */}
            <circle cx="12" cy="12" r="5.5" fill="#f1f5f9" />
            <ellipse cx="12" cy="12" rx="10" ry="3.2" transform="rotate(-22 12 12)" />
          </>
        )}
        {theme === 'puppy' && role === 'start' && (
          <>
            {/* Puppy */}
            <circle cx="12" cy="13" r="5.5" fill="#f1f5f9" />
            <path d="M7 9.5C5 9 4 11.5 5 14c.5 1.2 1.5 1.5 2 1" fill="#e2e8f0" />
            <path d="M17 9.5c2-.5 3 2 2 4.5-.5 1.2-1.5 1.5-2 1" fill="#e2e8f0" />
            <circle cx="10" cy="12" r="0.8" fill="#1e293b" />
            <circle cx="14" cy="12" r="0.8" fill="#1e293b" />
            <ellipse cx="12" cy="14.5" rx="1.3" ry="0.9" fill="#1e293b" />
          </>
        )}
        {theme === 'puppy' && role === 'finish' && (
          <>
            {/* Bone */}
            <path
              d="M6.5 8.5a2 2 0 1 1 1.5 3.3h8a2 2 0 1 1 1.5-3.3 2 2 0 1 1 0 3.7v-.4a2 2 0 1 1-1.5 3.3H8a2 2 0 1 1-1.5-3.3v.4a2 2 0 1 1 0-3.7z"
              fill="#f1f5f9"
            />
          </>
        )}
      </svg>
    </g>
  );
}

function MazeSvg({
  maze,
  theme,
  showPath,
  hidePathInPrint,
}: {
  maze: MazeData;
  theme: MazeTheme;
  showPath: boolean;
  hidePathInPrint?: boolean;
}) {
  const mazePixels = 420;
  const padding = 34;
  const viewSize = mazePixels + padding * 2;
  const cellSize = mazePixels / maze.size;
  const wallStroke = maze.size >= 15 ? 2.4 : maze.size >= 11 ? 2.8 : 3.4;

  const pathPoints = maze.solutionPath
    .map(([r, c]) => {
      const cx = padding + (c + 0.5) * cellSize;
      const cy = padding + (r + 0.5) * cellSize;
      return `${cx},${cy}`;
    })
    .join(' ');

  return (
    <svg
      viewBox={`0 0 ${viewSize} ${viewSize}`}
      className="mx-auto w-full max-w-[520px] select-none"
      role="img"
      aria-label={`${maze.size} by ${maze.size} ${THEME_CONFIG[theme].label} maze`}
    >
      {/* Subtle Start & Finish cell highlights */}
      <rect
        x={padding + 1.5}
        y={padding + 1.5}
        width={cellSize - 3}
        height={cellSize - 3}
        rx={4}
        fill="#f8fafc"
      />
      <rect
        x={padding + (maze.size - 1) * cellSize + 1.5}
        y={padding + (maze.size - 1) * cellSize + 1.5}
        width={cellSize - 3}
        height={cellSize - 3}
        rx={4}
        fill="#f8fafc"
      />

      {/* Solution path */}
      {showPath && (
        <polyline
          points={pathPoints}
          fill="none"
          stroke="#0284c7"
          strokeWidth={Math.max(2.5, cellSize * 0.16)}
          strokeDasharray={`${Math.max(5, cellSize * 0.2)} ${Math.max(4, cellSize * 0.16)}`}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={
            hidePathInPrint
              ? 'no-print'
              : 'print:stroke-slate-700'
          }
        />
      )}

      {/* Maze walls */}
      <g stroke="#1e293b" strokeWidth={wallStroke} strokeLinecap="round">
        {maze.cells.map((row, r) =>
          row.map((cell, c) => {
            const x1 = padding + c * cellSize;
            const y1 = padding + r * cellSize;
            const x2 = x1 + cellSize;
            const y2 = y1 + cellSize;

            return (
              <g key={`${r}-${c}`}>
                {cell.top && <line x1={x1} y1={y1} x2={x2} y2={y1} />}
                {cell.right && <line x1={x2} y1={y1} x2={x2} y2={y2} />}
                {cell.bottom && <line x1={x1} y1={y2} x2={x2} y2={y2} />}
                {cell.left && <line x1={x1} y1={y1} x2={x1} y2={y2} />}
              </g>
            );
          })
        )}
      </g>

      {/* Start & Finish Icons */}
      <ThemeIcon
        theme={theme}
        role="start"
        x={padding}
        y={padding}
        size={cellSize}
      />
      <ThemeIcon
        theme={theme}
        role="finish"
        x={padding + (maze.size - 1) * cellSize}
        y={padding + (maze.size - 1) * cellSize}
        size={cellSize}
      />

      {/* START & FINISH labels */}
      <text
        x={padding - 6}
        y={padding + cellSize * 0.5 + 3}
        textAnchor="end"
        fontSize="10"
        fontWeight="700"
        fill="#475569"
      >
        START
      </text>
      <text
        x={padding + mazePixels + 6}
        y={padding + (maze.size - 0.5) * cellSize + 3}
        textAnchor="start"
        fontSize="10"
        fontWeight="700"
        fill="#475569"
      >
        END
      </text>
    </svg>
  );
}

export function MazeWorksheet({ initialPhase }: { initialPhase?: PhaseId }) {
  const defaultSize: MazeSize =
    initialPhase && initialPhase >= 4
      ? 15
      : initialPhase === 3
        ? 11
        : 7;

  const [size, setSize] = useState<MazeSize>(defaultSize);
  const [theme, setTheme] = useState<MazeTheme>('bee');
  const [showSolution, setShowSolution] = useState(false);
  const [includeSolutionKey, setIncludeSolutionKey] = useState(true);
  const [maze, setMaze] = useState<MazeData>(() => generateMaze(defaultSize));

  const handleSizeChange = (nextSize: MazeSize) => {
    if (nextSize === size) return;
    setSize(nextSize);
    setMaze(generateMaze(nextSize));
  };

  const handleNewMaze = () => {
    setMaze(generateMaze(size));
  };

  const themeInfo = THEME_CONFIG[theme];
  usePageTitle(`Maze Adventure: ${themeInfo.label}`);
  const subtitle = `${size}×${size} Maze • ${themeInfo.label}`;

  return (
    <div className="space-y-6">
      {/* Interactive Controls */}
      <div className="no-print rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4">
            {/* Maze Size */}
            <div>
              <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500">
                Maze Size
              </span>
              <div className="inline-flex flex-wrap rounded-xl border border-slate-200 bg-slate-50 p-1">
                {SIZE_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={size === opt.value}
                    onClick={() => handleSizeChange(opt.value)}
                    className={`rounded-lg px-3 py-1.5 text-sm font-semibold transition ${
                      size === opt.value
                        ? 'bg-slate-900 text-white shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Theme */}
            <div>
              <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500">
                Theme
              </span>
              <div className="inline-flex flex-wrap rounded-xl border border-slate-200 bg-slate-50 p-1">
                {(Object.keys(THEME_CONFIG) as MazeTheme[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={theme === key}
                    onClick={() => setTheme(key)}
                    className={`rounded-lg px-3 py-1.5 text-sm font-semibold transition ${
                      theme === key
                        ? 'bg-slate-900 text-white shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {THEME_CONFIG[key].label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleNewMaze}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <RefreshCw className="h-4 w-4" />
              New Maze
            </button>
            <button
              type="button"
              onClick={() => setShowSolution((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-sm font-semibold transition ${
                showSolution
                  ? 'border-sky-300 bg-sky-50 text-sky-900'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {showSolution ? (
                <>
                  <EyeOff className="h-4 w-4" />
                  Hide Solution
                </>
              ) : (
                <>
                  <Eye className="h-4 w-4" />
                  Show Solution
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
            >
              <Printer className="h-4 w-4" />
              Print
            </button>
          </div>
        </div>

        <div className="mt-4 border-t border-slate-100 pt-3">
          <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-slate-700">
            <input
              type="checkbox"
              checked={includeSolutionKey}
              onChange={(e) => setIncludeSolutionKey(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-slate-900 focus:ring-slate-500"
            />
            Include solution key when printing
          </label>
        </div>
      </div>

      {/* Page 1: Printable Maze */}
      <div className="print-clean-card print-avoid-break rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <PrintableSheetHeader title="Maze Adventure" subtitle={subtitle} />

        <div className="mb-4 rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-700 print:bg-white">
          <p className="font-semibold text-slate-900">Directions:</p>
          <p>
            {themeInfo.prompt} Start at the <strong>{themeInfo.startLabel}</strong> and draw a line to the{' '}
            <strong>{themeInfo.finishLabel}</strong> without crossing any walls.
          </p>
        </div>

        <MazeSvg
          maze={maze}
          theme={theme}
          showPath={showSolution}
          hidePathInPrint
        />
      </div>

      {/* Page 2: Solution Key */}
      {includeSolutionKey && (
        <div className="hidden print-only print-page-break print-clean-card print-avoid-break rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <PrintableSheetHeader
            title="Maze Adventure — Solution Key"
            subtitle={subtitle}
          />
          <MazeSvg maze={maze} theme={theme} showPath />
        </div>
      )}
    </div>
  );
}
