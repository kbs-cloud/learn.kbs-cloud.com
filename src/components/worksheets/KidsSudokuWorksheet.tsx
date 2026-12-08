import { useState } from 'react';
import { usePageTitle } from '../../hooks/usePageTitle';
import {
  CheckCircle2,
  Eraser,
  Printer,
  RefreshCw,
  Shapes,
  Hash,
} from 'lucide-react';
import { PrintableSheetHeader } from './PrintableSheetHeader';
import { PhaseId } from '../../types/curriculum';
import {
  generateSudoku,
  SudokuDifficulty,
  SudokuPuzzle,
} from '../../utils/sudokuGenerator';

type DisplayMode = 'numbers' | 'shapes';

const DIFFICULTY_OPTIONS: { value: SudokuDifficulty; label: string }[] = [
  { value: 'easy', label: 'Easy' },
  { value: 'medium', label: 'Medium' },
  { value: 'challenge', label: 'Challenge' },
];

function ShapeSymbol({ value, size = 28 }: { value: number; size?: number }) {
  const commonProps = {
    width: size,
    height: size,
    viewBox: '0 0 32 32',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  };

  switch (value) {
    case 1:
      // Star
      return (
        <svg {...commonProps}>
          <polygon
            points="16,3 19.9,11.2 29,12.4 22.3,18.7 24,27.8 16,23.3 8,27.8 9.7,18.7 3,12.4 12.1,11.2"
            className="fill-slate-100 print:fill-none"
          />
        </svg>
      );
    case 2:
      // Circle
      return (
        <svg {...commonProps}>
          <circle cx="16" cy="16" r="10.5" className="fill-slate-100 print:fill-none" />
        </svg>
      );
    case 3:
      // Triangle
      return (
        <svg {...commonProps}>
          <polygon
            points="16,5 27.5,26 4.5,26"
            className="fill-slate-100 print:fill-none"
          />
        </svg>
      );
    case 4:
    default:
      // Square
      return (
        <svg {...commonProps}>
          <rect
            x="6"
            y="6"
            width="20"
            height="20"
            rx="2.5"
            className="fill-slate-100 print:fill-none"
          />
        </svg>
      );
  }
}

const SHAPE_NAMES: Record<number, string> = {
  1: 'Star',
  2: 'Circle',
  3: 'Triangle',
  4: 'Square',
};

function createEmptyInputs(size: number): (number | null)[][] {
  return Array.from({ length: size }, () => Array.from({ length: size }, () => null));
}

export function KidsSudokuWorksheet({ initialPhase }: { initialPhase?: PhaseId }) {
  const defaultSize: 4 | 6 = initialPhase && initialPhase >= 4 ? 6 : 4;

  const [size, setSize] = useState<4 | 6>(defaultSize);
  usePageTitle(`Kids Sudoku ${size} by ${size}`);
  const [difficulty, setDifficulty] = useState<SudokuDifficulty>('easy');
  const [displayMode, setDisplayMode] = useState<DisplayMode>('numbers');
  const [includeAnswerKey, setIncludeAnswerKey] = useState(true);

  const [puzzleData, setPuzzleData] = useState<SudokuPuzzle>(() =>
    generateSudoku(defaultSize, 'easy')
  );
  const [userInputs, setUserInputs] = useState<(number | null)[][]>(() =>
    createEmptyInputs(defaultSize)
  );
  const [checked, setChecked] = useState(false);

  const activeMode: DisplayMode = size === 4 ? displayMode : 'numbers';

  const startNewPuzzle = (nextSize: 4 | 6, nextDiff: SudokuDifficulty) => {
    setPuzzleData(generateSudoku(nextSize, nextDiff));
    setUserInputs(createEmptyInputs(nextSize));
    setChecked(false);
  };

  const handleSizeChange = (nextSize: 4 | 6) => {
    if (nextSize === size) return;
    setSize(nextSize);
    if (nextSize === 6) {
      setDisplayMode('numbers');
    }
    startNewPuzzle(nextSize, difficulty);
  };

  const handleDifficultyChange = (nextDiff: SudokuDifficulty) => {
    if (nextDiff === difficulty) return;
    setDifficulty(nextDiff);
    startNewPuzzle(size, nextDiff);
  };

  const handleClearInputs = () => {
    setUserInputs(createEmptyInputs(size));
    setChecked(false);
  };

  const handleNumberChange = (r: number, c: number, raw: string) => {
    const trimmed = raw.trim();
    let val: number | null = null;
    if (trimmed !== '') {
      const parsed = Number(trimmed);
      if (Number.isInteger(parsed) && parsed >= 1 && parsed <= size) {
        val = parsed;
      } else {
        return;
      }
    }
    setUserInputs((prev) =>
      prev.map((row, ri) => (ri === r ? row.map((cell, ci) => (ci === c ? val : cell)) : row))
    );
    if (checked) setChecked(false);
  };

  const handleShapeCycle = (r: number, c: number) => {
    setUserInputs((prev) =>
      prev.map((row, ri) => {
        if (ri !== r) return row;
        return row.map((cell, ci) => {
          if (ci !== c) return cell;
          if (cell === null) return 1;
          if (cell >= 4) return null;
          return cell + 1;
        });
      })
    );
    if (checked) setChecked(false);
  };

  // Compute check summary when checked is true
  let totalEmpty = 0;
  let filledCount = 0;
  let wrongCount = 0;
  for (let r = 0; r < puzzleData.size; r++) {
    for (let c = 0; c < puzzleData.size; c++) {
      if (puzzleData.puzzle[r][c] === null) {
        totalEmpty++;
        const val = userInputs[r]?.[c] ?? null;
        if (val !== null) {
          filledCount++;
          if (val !== puzzleData.solution[r][c]) {
            wrongCount++;
          }
        }
      }
    }
  }
  const allSolved = checked && filledCount === totalEmpty && wrongCount === 0;

  const cellSizeClass =
    puzzleData.size === 4
      ? 'size-12 sm:size-20 print:size-20 text-2xl'
      : 'size-9 sm:size-14 print:size-14 text-xl';

  const keyCellSizeClass =
    puzzleData.size === 4 ? 'size-11 sm:size-12 text-lg' : 'size-9 sm:size-10 text-base';

  const getCellBorderClasses = (r: number, c: number) => {
    const { boxRows, boxCols, size: gridSize } = puzzleData;
    const classes = ['border-slate-300'];
    if (r === 0) classes.push('border-t-[3px] border-t-slate-900');
    else if (r % boxRows === 0) classes.push('border-t-[3px] border-t-slate-800');
    else classes.push('border-t');

    if (c === 0) classes.push('border-l-[3px] border-l-slate-900');
    else if (c % boxCols === 0) classes.push('border-l-[3px] border-l-slate-800');
    else classes.push('border-l');

    if (r === gridSize - 1) classes.push('border-b-[3px] border-b-slate-900');
    if (c === gridSize - 1) classes.push('border-r-[3px] border-r-slate-900');
    return classes.join(' ');
  };

  const subtitle = `${puzzleData.size}×${puzzleData.size} Logic Puzzle • ${
    difficulty.charAt(0).toUpperCase() + difficulty.slice(1)
  } • ${activeMode === 'shapes' ? 'Shapes Mode' : 'Numbers Mode'}`;

  return (
    <div className="space-y-6">
      {/* Interactive Controls */}
      <div className="no-print rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4">
            {/* Grid Size */}
            <div>
              <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500">
                Grid Size
              </span>
              <div className="inline-flex max-w-full flex-wrap rounded-xl border border-slate-200 bg-slate-50 p-1">
                <button
                  type="button"
                  aria-pressed={size === 4}
                  onClick={() => handleSizeChange(4)}
                  className={`rounded-lg px-3 py-1.5 text-sm font-semibold transition ${
                    size === 4
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  4×4 (K–Grade 2)
                </button>
                <button
                  type="button"
                  aria-pressed={size === 6}
                  onClick={() => handleSizeChange(6)}
                  className={`rounded-lg px-3 py-1.5 text-sm font-semibold transition ${
                    size === 6
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  6×6 (Grades 3–6)
                </button>
              </div>
            </div>

            {/* Difficulty */}
            <div>
              <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500">
                Difficulty
              </span>
              <div className="inline-flex max-w-full flex-wrap rounded-xl border border-slate-200 bg-slate-50 p-1">
                {DIFFICULTY_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={difficulty === opt.value}
                    onClick={() => handleDifficultyChange(opt.value)}
                    className={`rounded-lg px-3 py-1.5 text-sm font-semibold transition ${
                      difficulty === opt.value
                        ? 'bg-slate-900 text-white shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Display Mode (4x4 only) */}
            {size === 4 && (
              <div>
                <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Display Mode
                </span>
                <div className="inline-flex max-w-full flex-wrap rounded-xl border border-slate-200 bg-slate-50 p-1">
                  <button
                    type="button"
                    aria-pressed={displayMode === 'numbers'}
                    onClick={() => setDisplayMode('numbers')}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold transition ${
                      displayMode === 'numbers'
                        ? 'bg-slate-900 text-white shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Hash className="h-4 w-4" />
                    Numbers
                  </button>
                  <button
                    type="button"
                    aria-pressed={displayMode === 'shapes'}
                    onClick={() => setDisplayMode('shapes')}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold transition ${
                      displayMode === 'shapes'
                        ? 'bg-slate-900 text-white shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Shapes className="h-4 w-4" />
                    Shapes
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => startNewPuzzle(size, difficulty)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <RefreshCw className="h-4 w-4" />
              New Puzzle
            </button>
            <button
              type="button"
              onClick={() => setChecked(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-100"
            >
              <CheckCircle2 className="h-4 w-4" />
              Check Answers
            </button>
            <button
              type="button"
              onClick={handleClearInputs}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <Eraser className="h-4 w-4" />
              Clear Inputs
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

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
          <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-slate-700">
            <input
              type="checkbox"
              checked={includeAnswerKey}
              onChange={(e) => setIncludeAnswerKey(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-slate-900 focus:ring-slate-500"
            />
            Include answer key when printing
          </label>

          {checked && (
            <div
              className={`rounded-lg px-3 py-1 text-sm font-semibold ${
                allSolved
                  ? 'bg-emerald-50 text-emerald-800'
                  : wrongCount > 0
                    ? 'bg-rose-50 text-rose-800'
                    : 'bg-amber-50 text-amber-800'
              }`}
            >
              {allSolved
                ? 'Awesome job! Every cell is correct!'
                : wrongCount > 0
                  ? `${wrongCount} cell${wrongCount === 1 ? '' : 's'} need${
                      wrongCount === 1 ? 's' : ''
                    } another look.`
                  : `${filledCount} of ${totalEmpty} cells filled — all correct so far!`}
            </div>
          )}
        </div>
      </div>

      {/* Page 1: Printable Puzzle Sheet */}
      <div className="print-clean-card print-avoid-break rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <PrintableSheetHeader title="Kids Sudoku" subtitle={subtitle} />

        <div className="mb-6 rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-700 print:bg-white">
          <p className="font-semibold text-slate-900">How to Play:</p>
          <p>
            Fill every empty box so each <strong>row</strong>, <strong>column</strong>, and{' '}
            <strong>
              {puzzleData.boxRows}×{puzzleData.boxCols} bold block
            </strong>{' '}
            has{' '}
            {activeMode === 'shapes'
              ? 'all 4 shapes (Star, Circle, Triangle, Square) without repeating.'
              : `the numbers 1 to ${puzzleData.size} without repeating.`}
          </p>
          {activeMode === 'shapes' && (
            <div className="mt-2.5 flex flex-wrap items-center gap-4 border-t border-slate-200 pt-2 text-xs font-medium text-slate-700">
              <span className="font-semibold uppercase tracking-wide text-slate-500">
                Shapes:
              </span>
              {[1, 2, 3, 4].map((val) => (
                <span key={val} className="inline-flex items-center gap-1.5">
                  <ShapeSymbol value={val} size={18} />
                  <span>{SHAPE_NAMES[val]}</span>
                </span>
              ))}
              <span className="no-print text-slate-500">(Click an empty box to cycle shapes)</span>
            </div>
          )}
        </div>

        {/* Sudoku Grid */}
        <div className="flex justify-center py-2">
          <div
            className="inline-grid border-collapse bg-white"
            style={{
              gridTemplateColumns: `repeat(${puzzleData.size}, minmax(0, 1fr))`,
            }}
            role="grid"
            aria-label={`${puzzleData.size} by ${puzzleData.size} Sudoku grid`}
          >
            {puzzleData.puzzle.map((row, r) =>
              row.map((given, c) => {
                const isGiven = given !== null;
                const userVal = userInputs[r]?.[c] ?? null;
                const isCorrect =
                  checked && !isGiven && userVal !== null && userVal === puzzleData.solution[r][c];
                const isWrong =
                  checked && !isGiven && userVal !== null && userVal !== puzzleData.solution[r][c];

                const bgClass = isGiven
                  ? 'bg-slate-50 print:bg-white'
                  : isCorrect
                    ? 'bg-emerald-50 print:bg-white'
                    : isWrong
                      ? 'bg-rose-50 print:bg-white'
                      : 'bg-white';

                return (
                  <div
                    key={`${r}-${c}`}
                    className={`flex items-center justify-center ${cellSizeClass} ${getCellBorderClasses(
                      r,
                      c
                    )} ${bgClass}`}
                  >
                    {isGiven ? (
                      <span className="font-bold text-slate-900 select-none">
                        {activeMode === 'shapes' ? (
                          <ShapeSymbol value={given} size={32} />
                        ) : (
                          given
                        )}
                      </span>
                    ) : activeMode === 'shapes' ? (
                      <button
                        type="button"
                        onClick={() => handleShapeCycle(r, c)}
                        className="no-print flex h-full w-full items-center justify-center text-slate-700 transition hover:bg-slate-100/70 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-slate-400"
                        aria-label={`Row ${r + 1} Column ${c + 1}: ${
                          userVal ? SHAPE_NAMES[userVal] : 'Empty, click to choose shape'
                        }`}
                      >
                        {userVal ? (
                          <ShapeSymbol value={userVal} size={30} />
                        ) : (
                          <span className="text-xs text-slate-300">•</span>
                        )}
                      </button>
                    ) : (
                      <input
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        value={userVal ?? ''}
                        onChange={(e) => handleNumberChange(r, c, e.target.value)}
                        aria-label={`Row ${r + 1} Column ${c + 1}`}
                        className={`no-print h-full w-full bg-transparent text-center font-semibold focus:outline-none focus:ring-2 focus:ring-inset focus:ring-slate-400 ${
                          isCorrect
                            ? 'text-emerald-700'
                            : isWrong
                              ? 'text-rose-700'
                              : 'text-slate-700'
                        }`}
                      />
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* Page 2: Answer Key */}
      {includeAnswerKey && (
        <div className="hidden print-only print-page-break print-clean-card print-avoid-break rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <PrintableSheetHeader
            title="Kids Sudoku — Answer Key"
            subtitle={subtitle}
          />
          <div className="flex justify-center py-4">
            <div
              className="inline-grid border-collapse bg-white"
              style={{
                gridTemplateColumns: `repeat(${puzzleData.size}, minmax(0, 1fr))`,
              }}
            >
              {puzzleData.solution.map((row, r) =>
                row.map((val, c) => {
                  const wasGiven = puzzleData.puzzle[r][c] !== null;
                  return (
                    <div
                      key={`key-${r}-${c}`}
                      className={`flex items-center justify-center ${keyCellSizeClass} ${getCellBorderClasses(
                        r,
                        c
                      )} ${wasGiven ? 'bg-slate-100 print:bg-slate-50' : 'bg-white'}`}
                    >
                      <span
                        className={
                          wasGiven
                            ? 'font-bold text-slate-900'
                            : 'font-semibold text-slate-600'
                        }
                      >
                        {activeMode === 'shapes' ? (
                          <ShapeSymbol value={val} size={22} />
                        ) : (
                          val
                        )}
                      </span>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
