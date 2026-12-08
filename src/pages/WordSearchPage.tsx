import { useId, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { RelatedActivities } from '../components/RelatedActivities';
import {
  CheckCircle2,
  Printer,
  RefreshCw,
  Sparkles,
  Wand2,
} from 'lucide-react';
import { UnavailablePuzzlePack } from '../components/UnavailablePuzzlePack';
import { PHASES, PHASE_MAP } from '../data/phases';
import { WORD_SEARCH_PACKS } from '../data/wordSearchPacks';
import { useProgress } from '../hooks/useProgress';
import { usePageTitle } from '../hooks/usePageTitle';
import type { PhaseId } from '../types/curriculum';
import { generateWordSearch } from '../utils/wordSearchGenerator';

type Cell = { r: number; c: number };
const arrowSteps = new Map<string, Cell>([
  ['ArrowUp', { r: -1, c: 0 }], ['ArrowDown', { r: 1, c: 0 }],
  ['ArrowLeft', { r: 0, c: -1 }], ['ArrowRight', { r: 0, c: 1 }],
]);

export function WordSearchPage() {
  const [params] = useSearchParams();
  const packId = params.get('pack');
  const linkedPack = WORD_SEARCH_PACKS.find(({ id }) => id === packId);
  if (packId !== null && !linkedPack) {
    return <UnavailablePuzzlePack title="Word search unavailable" browseTo="/word-search" browseLabel="Browse word searches" />;
  }
  return <WordSearchStudio key={linkedPack?.id ?? 'browse'} initialPackId={linkedPack?.id ?? WORD_SEARCH_PACKS[0].id} linked={!!linkedPack} />;
}

function WordSearchStudio({ initialPackId, linked }: { initialPackId: string; linked: boolean }) {
  const [mode, setMode] = useState<'curated' | 'custom'>('curated');
  const [phaseFilter, setPhaseFilter] = useState('');
  const [selectedPackId, setSelectedPackId] = useState(initialPackId);
  const [pickerOpen, setPickerOpen] = useState(!linked);
  const pickerSummary = useRef<HTMLElement>(null);
  const focused = linked && mode === 'curated';

  // Custom generator state
  const [customTitle, setCustomTitle] = useState('My Custom Word Search');
  const [customWordsText, setCustomWordsText] = useState(
    'READING\nSCIENCE\nPLANET\nPUZZLE\nGARDEN\nRAINBOW\nEXPLORE\nLEARN',
  );
  const [customSize, setCustomSize] = useState<number>(12);
  const [customDiagonal, setCustomDiagonal] = useState(true);
  const [customBackward, setCustomBackward] = useState(false);

  const [seed, setSeed] = useState<number>(101);
  const [includeAnswerKey, setIncludeAnswerKey] = useState(true);

  // Interactive selection state
  const [foundWords, setFoundWords] = useState<Record<string, Cell[]>>({});
  const [anchorCell, setAnchorCell] = useState<Cell | null>(null);
  const [hoverCell, setHoverCell] = useState<Cell | null>(null);
  const [focusedTile, setFocusedTile] = useState<Cell>({ r: 0, c: 0 });
  const gridRef = useRef<HTMLDivElement>(null);
  const gridHelpId = useId();
  const foundCount = Object.keys(foundWords).length;

  const { markComplete, isCompleted } = useProgress();

  const filteredPacks = useMemo(() => {
    if (!phaseFilter) return WORD_SEARCH_PACKS;
    return WORD_SEARCH_PACKS.filter(p => String(p.phase) === phaseFilter);
  }, [phaseFilter]);

  const activePack = useMemo(
    () =>
      WORD_SEARCH_PACKS.find((p) => p.id === selectedPackId) ??
      WORD_SEARCH_PACKS[0],
    [selectedPackId],
  );

  const puzzleConfig = useMemo(() => {
    if (mode === 'curated') {
      return {
        id: activePack.id,
        title: activePack.title,
        phase: activePack.phase,
        category: activePack.category,
        words: activePack.words,
        size: activePack.gridSize,
        allowDiagonal: activePack.allowDiagonal,
        allowBackward: activePack.allowBackward,
      };
    }

    const parsedWords = customWordsText
      .split(/[\n,;]+/)
      .map((w) => w.trim())
      .filter(Boolean);

    return {
      id: 'custom-word-search',
      title: customTitle.trim() || 'Custom Word Search',
      phase: 3 as PhaseId,
      category: 'Custom List',
      words: parsedWords,
      size: customSize,
      allowDiagonal: customDiagonal,
      allowBackward: customBackward,
    };
  }, [
    mode,
    activePack,
    customTitle,
    customWordsText,
    customSize,
    customDiagonal,
    customBackward,
  ]);
  usePageTitle(puzzleConfig.title);

  const puzzle = useMemo(
    () =>
      generateWordSearch({
        words: puzzleConfig.words,
        size: puzzleConfig.size,
        allowDiagonal: puzzleConfig.allowDiagonal,
        allowBackward: puzzleConfig.allowBackward,
        seed,
      }),
    [puzzleConfig, seed],
  );

  const foundCellSet = useMemo(
    () => new Set(Object.values(foundWords).flat().map(({ r, c }) => [r, c].join(','))),
    [foundWords],
  );

  const answerCellSet = useMemo(() => {
    const set = new Set<string>();
    for (const pw of puzzle.placedWords) {
      for (const cell of pw.cells) {
        set.add(`${cell.r},${cell.c}`);
      }
    }
    return set;
  }, [puzzle.placedWords]);

  const previewCellSet = useMemo(() => {
    const set = new Set<string>();
    if (!anchorCell || !hoverCell) return set;

    const dr = hoverCell.r - anchorCell.r;
    const dc = hoverCell.c - anchorCell.c;
    const absR = Math.abs(dr);
    const absC = Math.abs(dc);

    const isStraight = dr === 0 || dc === 0 || absR === absC;
    if (!isStraight) {
      set.add(`${anchorCell.r},${anchorCell.c}`);
      return set;
    }

    const steps = Math.max(absR, absC);
    const stepR = dr === 0 ? 0 : dr / absR;
    const stepC = dc === 0 ? 0 : dc / absC;

    for (let i = 0; i <= steps; i += 1) {
      set.add(`${anchorCell.r + i * stepR},${anchorCell.c + i * stepC}`);
    }
    return set;
  }, [anchorCell, hoverCell]);

  function clearSelection() {
    setAnchorCell(null);
    setHoverCell(null);
  }

  function resetPuzzle() {
    setFoundWords({});
    setFocusedTile({ r: 0, c: 0 });
    clearSelection();
  }

  function handleSelectPack(packId: string) {
    if (packId !== selectedPackId) {
      setSelectedPackId(packId);
      resetPuzzle();
    }
    if (linked) {
      setPickerOpen(false);
      pickerSummary.current?.focus();
    }
  }

  function handleRegenerate() {
    setSeed((s) => s + 1);
    resetPuzzle();
  }

  function handleTileKeyDown(event: KeyboardEvent<HTMLButtonElement>, r: number, c: number) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'Escape' && anchorCell) {
      event.preventDefault();
      event.stopPropagation();
      clearSelection();
      return;
    }
    const step = arrowSteps.get(event.key);
    if (!step) return;
    event.preventDefault();
    const cell = `${r + step.r},${c + step.c}`;
    gridRef.current?.querySelector<HTMLButtonElement>(`[data-tile="${cell}"]`)?.focus();
  }

  function handleCellClick(r: number, c: number) {
    if (!anchorCell) {
      setAnchorCell({ r, c });
      setHoverCell({ r, c });
      return;
    }

    const sameCell = anchorCell.r === r && anchorCell.c === c;
    const match = sameCell
      ? puzzle.placedWords.find(pw => pw.word === puzzle.grid[r][c])
      : puzzle.placedWords.find(
          (pw) =>
            (pw.start.r === anchorCell.r &&
              pw.start.c === anchorCell.c &&
              pw.end.r === r &&
              pw.end.c === c) ||
            (pw.end.r === anchorCell.r &&
              pw.end.c === anchorCell.c &&
              pw.start.r === r &&
              pw.start.c === c),
        );

    if (match && !foundWords[match.word]) {
      setFoundWords({ ...foundWords, [match.word]: sameCell ? [{ r, c }] : match.cells });
      if (
        mode === 'curated' &&
        foundCount + 1 === puzzle.placedWords.length &&
        !isCompleted(activePack.id)
      ) {
        markComplete(activePack.id);
      }
    }

    clearSelection();
  }

  const allFound =
    puzzle.placedWords.length > 0 &&
    foundCount === puzzle.placedWords.length;

  const phaseInfo = PHASE_MAP[puzzleConfig.phase];

  return (
    <div className="space-y-4">
      <div className="no-print">
        <h1 className="font-display text-3xl font-bold text-slate-900">
          {focused ? puzzleConfig.title : 'Word Search Studio'}
        </h1>
        <p id={gridHelpId} className="mt-1 text-slate-600">
          Select the first and last tile of each word.
          {puzzle.placedWords.some(({ word }) => word.length === 1) && ' For a one-letter word, select the same tile twice.'}
          {' '}Use arrow keys to move, Enter to select, and Escape to clear a selection.
        </p>
      </div>

      <div className="no-print rounded-2xl border border-amber-200/80 bg-white p-4 sm:p-5 shadow-sm space-y-4">
        <details open={pickerOpen} onToggle={event => setPickerOpen(event.currentTarget.open)}>
          <summary ref={pickerSummary} className="cursor-pointer text-sm font-semibold text-teal-900">Browse word searches or make your own</summary>
          <div className="mt-3 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                aria-pressed={mode === 'curated'}
                onClick={() => {
                  if (mode === 'curated') return;
                  setMode('curated');
                  resetPuzzle();
                }}
                className={`rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
                  mode === 'curated'
                    ? 'bg-slate-900 text-white'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-amber-50'
                }`}
              >
                Curated Packs
              </button>
              <button
                type="button"
                aria-pressed={mode === 'custom'}
                onClick={() => {
                  if (mode === 'custom') return;
                  setMode('custom');
                  resetPuzzle();
                }}
                className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
                  mode === 'custom'
                    ? 'bg-slate-900 text-white'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-amber-50'
                }`}
              >
                <Wand2 className="h-4 w-4" />
                Custom Generator
              </button>
            </div>
            {mode === 'curated' ? (
              <>
                <div className="flex flex-wrap items-center gap-2">
                  <label htmlFor="word-search-grade" className="text-sm font-semibold text-slate-700">Grade range</label>
                  <select id="word-search-grade" value={phaseFilter} onChange={event => setPhaseFilter(event.target.value)}
                    className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm">
                    <option value="">All grades</option>
                    {PHASES.map(({ id, gradeRange }) => <option key={id} value={id}>{gradeRange}</option>)}
                  </select>
                </div>

                <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                  {filteredPacks.map((pack) => {
                    const active = pack.id === activePack.id;
                    const done = isCompleted(pack.id);
                    const pInfo = PHASE_MAP[pack.phase];
                    return (
                      <button
                        key={pack.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => handleSelectPack(pack.id)}
                        className={`text-left rounded-xl border p-3 transition-all ${
                          active
                            ? 'border-slate-900 bg-amber-50/70 ring-1 ring-slate-900'
                            : 'border-slate-200 bg-white hover:border-amber-300'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`inline-block rounded-full border px-2 py-0.5 text-[11px] font-bold ${pInfo.badgeClass}`}
                          >
                            {pInfo.gradeRange}
                          </span>
                          {done && (
                            <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                          )}
                        </div>
                        <div className="mt-1.5 font-display font-bold text-sm text-slate-900">
                          {pack.title}
                        </div>
                        <div className="text-xs text-slate-500">
                          {pack.words.length} words • {pack.gridSize}×{pack.gridSize}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-3">
                  <div>
                    <label htmlFor="word-search-title" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                      Worksheet Title
                    </label>
                    <input
                      id="word-search-title"
                      type="text"
                      value={customTitle}
                      onChange={(e) => setCustomTitle(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
                      placeholder="Spelling Week 4"
                    />
                  </div>
                  <div>
                    <label htmlFor="word-search-words" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                      Words (one per line or comma-separated)
                    </label>
                    <textarea
                      id="word-search-words"
                      rows={5}
                      value={customWordsText}
                      onChange={(e) => {
                        setCustomWordsText(e.target.value);
                        resetPuzzle();
                      }}
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-mono focus:border-slate-900 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <label htmlFor="word-search-grid-size" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                      Grid size
                    </label>
                    <select
                      id="word-search-grid-size"
                      value={customSize}
                      onChange={(e) => {
                        setCustomSize(Number(e.target.value));
                        resetPuzzle();
                      }}
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm bg-white"
                    >
                      <option value={8}>8 × 8 (Early / Small)</option>
                      <option value={10}>10 × 10 (Standard)</option>
                      <option value={12}>12 × 12 (Medium)</option>
                      <option value={15}>15 × 15 (Challenge)</option>
                    </select>
                  </div>
                  <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={customDiagonal}
                      onChange={(e) => {
                        setCustomDiagonal(e.target.checked);
                        resetPuzzle();
                      }}
                      className="rounded border-slate-300"
                    />
                    Allow diagonal words
                  </label>
                  <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={customBackward}
                      onChange={(e) => {
                        setCustomBackward(e.target.checked);
                        resetPuzzle();
                      }}
                      className="rounded border-slate-300"
                    />
                    Allow backward words
                  </label>
                </div>
              </div>
            )}
          </div>
        </details>

        {puzzle.unplacedWords.length > 0 && (
          <p role="status" className="break-words rounded-xl border border-amber-300 bg-amber-50 p-3 text-sm text-amber-950">
            These words did not fit in the grid. Try a larger grid or shorter words.
            {' '}<strong>{puzzle.unplacedWords.join(', ')}</strong>
          </p>
        )}
        {mode === 'custom' && puzzle.placedWords.length === 0 && puzzle.unplacedWords.length === 0 && (
          <p role="status" className="text-sm text-slate-700">Add a word to build a word search.</p>
        )}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleRegenerate}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              <RefreshCw className="h-4 w-4" />
              Shuffle Grid
            </button>
            <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={includeAnswerKey}
                onChange={(e) => setIncludeAnswerKey(e.target.checked)}
                className="rounded border-slate-300"
              />
              Include answer key when printing
            </label>
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            disabled={puzzle.placedWords.length === 0}
            className="inline-flex items-center gap-2 rounded-xl bg-rose-800 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-rose-900 disabled:opacity-50"
          >
            <Printer className="h-4 w-4" />
            Print Worksheet
          </button>
        </div>
      </div>

      {allFound && (
        <div className="no-print flex items-center justify-between gap-3 rounded-2xl border border-emerald-300 bg-emerald-50 p-4 text-emerald-900">
          <div className="flex items-center gap-2.5">
            <Sparkles className="h-5 w-5 text-emerald-600 shrink-0" />
            <div>
              <div className="font-display font-bold">
                Awesome job! You found every word!
              </div>
              <div className="text-xs text-emerald-800">
                Try another pack or shuffle the grid to play again.
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={handleRegenerate}
            className="rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
          >
            Play Again
          </button>
        </div>
      )}

      {/* Printable Puzzle Sheet */}
      <section className="print-clean-card rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm">
        <div className={`flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4 mb-6 ${focused ? 'hidden print:flex' : 'flex'}`}>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                KBS Learn • Word Search
              </span>
              {mode === 'curated' && <span
                className={`rounded-full border px-2 py-0.5 text-[11px] font-bold ${phaseInfo.badgeClass}`}
              >
                {phaseInfo.gradeRange}
              </span>}
            </div>
            <h2 className="font-display text-2xl font-bold text-slate-900">
              {puzzleConfig.title}
            </h2>
          </div>

          <div className="text-sm text-slate-600 space-y-1 min-w-[190px]">
            <div>Name: _______________________</div>
            <div>Date: ________________________</div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8">
          <div className="flex w-full overflow-x-auto">
            <div
              ref={gridRef}
              className="mx-auto grid shrink-0 select-none border-2 border-slate-800 bg-white"
              role="grid"
              aria-label="Word search grid"
              aria-describedby={gridHelpId}
            >
              {puzzle.grid.map((row, r) => (
                <div key={r} role="row" className="flex">
                  {row.map((letter, c) => {
                    const key = `${r},${c}`;
                    const isAnchor = anchorCell?.r === r && anchorCell?.c === c;
                    const isPreview = previewCellSet.has(key);
                    const isFound = foundCellSet.has(key);

                    return (
                      <div key={key} role="gridcell">
                        <button
                          type="button"
                          tabIndex={focusedTile.r === r && focusedTile.c === c ? 0 : -1}
                          data-tile={key}
                          aria-label={`${letter}, row ${r + 1}, column ${c + 1}${isFound ? ', found' : ''}`}
                          aria-pressed={isAnchor}
                          onKeyDown={event => handleTileKeyDown(event, r, c)}
                          onFocus={() => {
                            setFocusedTile({ r, c });
                            if (anchorCell) setHoverCell({ r, c });
                          }}
                          onClick={() => handleCellClick(r, c)}
                          onMouseEnter={() => {
                            if (anchorCell) setHoverCell({ r, c });
                          }}
                          className={`flex items-center justify-center border border-slate-200 font-display font-bold transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-slate-900 print:bg-white print:text-slate-900 print:outline-none ${
                            puzzle.grid.length <= 10
                              ? 'h-9 w-9 sm:h-10 sm:w-10 text-base sm:text-lg'
                              : puzzle.grid.length <= 13
                                ? 'h-7 w-7 sm:h-8 sm:w-8 text-sm sm:text-base'
                                : 'h-6 w-6 sm:h-7 sm:w-7 text-xs sm:text-sm'
                          } ${
                            isAnchor
                              ? 'bg-amber-300 text-slate-900'
                              : isPreview
                                ? 'bg-amber-100 text-slate-900'
                                : isFound
                                  ? 'bg-emerald-200 text-emerald-950'
                                  : 'bg-white text-slate-900 hover:bg-slate-50'
                          }`}
                        >
                          {letter}
                        </button>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          <div className="w-full lg:w-64 shrink-0">
            <h3 aria-live="polite" aria-atomic="true" className="font-display text-sm font-bold uppercase tracking-wider text-slate-700 mb-3">
              Words to Find <span className="no-print">({foundCount}/{puzzle.placedWords.length})</span>
            </h3>
            <ul className="grid grid-cols-2 lg:grid-cols-1 gap-2">
              {puzzle.placedWords.map((pw) => {
                const found = !!foundWords[pw.word];
                return (
                  <li
                    key={pw.word}
                    className={`flex items-center gap-2 rounded-lg border px-3 py-1.5 text-sm font-semibold tracking-wide print:border-slate-200 print:bg-white print:text-slate-800 print:no-underline ${
                      found
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-800 line-through'
                        : 'border-slate-200 bg-slate-50/70 text-slate-800'
                    }`}
                  >
                    <span
                      className={`h-3 w-3 rounded-sm border print:border-slate-400 print:bg-white ${
                        found
                          ? 'border-emerald-600 bg-emerald-600'
                          : 'border-slate-400 bg-white'
                      }`}
                    />
                    {pw.word}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* Answer Key on Page 2 when printing */}
      {includeAnswerKey && (
        <section className="hidden print-only print-page-break rounded-2xl border border-slate-300 bg-white p-6">
          <div className="border-b border-slate-200 pb-3 mb-5">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
              KBS Learn • Answer Key
            </div>
            <h2 className="font-display text-xl font-bold text-slate-900">
              {puzzleConfig.title} — Solution
            </h2>
          </div>

          <div className="flex justify-center">
            <div
              className="inline-grid border-2 border-slate-800"
              style={{
                gridTemplateColumns: `repeat(${puzzle.grid.length}, minmax(0, 1fr))`,
              }}
            >
              {puzzle.grid.map((row, r) =>
                row.map((letter, c) => {
                  const highlighted = answerCellSet.has(`${r},${c}`);
                  return (
                    <div
                      key={`ans-${r}-${c}`}
                      className={`flex h-7 w-7 items-center justify-center border border-slate-200 font-display text-xs font-bold ${
                        highlighted
                          ? 'bg-slate-800 text-white'
                          : 'bg-white text-slate-400'
                      }`}
                    >
                      {letter}
                    </div>
                  );
                }),
              )}
            </div>
          </div>
        </section>
      )}
      {mode === 'curated' && <RelatedActivities phase={activePack.phase} activityId={activePack.id} />}
    </div>
  );
}

export default WordSearchPage;
