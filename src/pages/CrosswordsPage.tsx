import { useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { RelatedActivities } from '../components/RelatedActivities';
import {
  CheckCircle2,
  Eye,
  Plus,
  Printer,
  RotateCcw,
  Sparkles,
  Trash2,
  Wand2,
} from 'lucide-react';
import { UnavailablePuzzlePack } from '../components/UnavailablePuzzlePack';
import { CROSSWORD_PACKS } from '../data/crosswordPacks';
import { PHASES, PHASE_MAP } from '../data/phases';
import { useProgress } from '../hooks/useProgress';
import { usePageTitle } from '../hooks/usePageTitle';
import { generateCrossword } from '../utils/crosswordGenerator';

type Direction = 'across' | 'down';
const oppositeDirection = { across: 'down', down: 'across' } as const;
const printCellClass = 'print:h-[var(--crossword-print-cell)] print:w-[var(--crossword-print-cell)]';

export function CrosswordsPage() {
  const [params] = useSearchParams();
  const packId = params.get('pack');
  const linkedPack = CROSSWORD_PACKS.find(({ id }) => id === packId);
  if (packId !== null && !linkedPack) {
    return <UnavailablePuzzlePack title="Crossword unavailable" browseTo="/crosswords" browseLabel="Browse crosswords" />;
  }
  return <CrosswordsStudio key={linkedPack?.id ?? 'browse'} initialPackId={linkedPack?.id ?? CROSSWORD_PACKS[0].id} linked={!!linkedPack} />;
}

function CrosswordsStudio({ initialPackId, linked }: { initialPackId: string; linked: boolean }) {
  const [mode, setMode] = useState<'curated' | 'custom'>('curated');
  const [phaseFilter, setPhaseFilter] = useState('');
  const [selectedPackId, setSelectedPackId] = useState(initialPackId);
  const [pickerOpen, setPickerOpen] = useState(!linked);
  const pickerSummary = useRef<HTMLElement>(null);
  const focused = linked && mode === 'curated';

  // Custom crossword builder
  const [customTitle, setCustomTitle] = useState('My Custom Crossword');
  const [customEntries, setCustomEntries] = useState<
    { word: string; clue: string }[]
  >([
    { word: 'PLANET', clue: 'A large world orbiting a star' },
    { word: 'STAR', clue: 'A bright ball of burning gas in space' },
    { word: 'EARTH', clue: 'Our home planet' },
    { word: 'ORBIT', clue: 'Curved path around a sun or planet' },
    { word: 'MOON', clue: 'Natural satellite that orbits Earth' },
    { word: 'TELESCOPE', clue: 'Tool used to see distant objects in the sky' },
  ]);
  const entryList = useRef<HTMLDivElement>(null);
  const addWordButton = useRef<HTMLButtonElement>(null);
  const editedRow = useRef<number | null>(null);

  useLayoutEffect(() => {
    if (editedRow.current === null) return;
    const row = entryList.current?.children[editedRow.current];
    editedRow.current = null;
    (row?.querySelector<HTMLInputElement>('input') ?? addWordButton.current)?.focus();
  }, [customEntries]);

  const [inputs, setInputs] = useState<Record<string, string>>({});
  const [selectedCell, setSelectedCell] = useState<{
    r: number;
    c: number;
  } | null>(null);
  const [direction, setDirection] = useState<Direction>('across');
  const cells = useRef(new Map<string, HTMLInputElement>());
  const [checkedStatus, setCheckedStatus] = useState<
    Record<string, 'correct' | 'wrong'>
  >({});
  const [checkMessage, setCheckMessage] = useState('');
  const [includeAnswerKey, setIncludeAnswerKey] = useState(true);

  const { markComplete, isCompleted } = useProgress();
  const filteredPacks = phaseFilter ? CROSSWORD_PACKS.filter(pack => String(pack.phase) === phaseFilter) : CROSSWORD_PACKS;

  const activePack = useMemo(
    () =>
      CROSSWORD_PACKS.find((p) => p.id === selectedPackId) ?? CROSSWORD_PACKS[0],
    [selectedPackId],
  );

  const activeConfig = useMemo(() => {
    if (mode === 'curated') {
      return {
        id: activePack.id,
        title: activePack.title,
        phase: activePack.phase,
        description: activePack.description,
        entries: activePack.entries,
      };
    }
    return {
      id: 'custom-crossword',
      title: customTitle.trim() || 'Custom Crossword',
      phase: 4 as const,
      description: 'Custom-built crossword puzzle',
      entries: customEntries.filter((e) => e.word.trim().length >= 2),
    };
  }, [mode, activePack, customTitle, customEntries]);
  usePageTitle(activeConfig.title);

  const crossword = useMemo(
    () => generateCrossword(activeConfig.entries),
    [activeConfig.entries],
  );
  const firstRow = crossword.grid.findIndex(row => row.some(Boolean));
  const firstColumn = crossword.grid[firstRow]?.findIndex(Boolean) ?? -1;
  const printCellSize = Math.min(28, 600 / Math.max(1, crossword.cols, crossword.rows));
  const gridStyle = {
    gridTemplateColumns: `repeat(${crossword.cols}, minmax(0, 1fr))`,
    '--crossword-print-cell': `${printCellSize}px`,
    '--crossword-print-letter': `${Math.min(12, printCellSize * 0.65)}px`,
    '--crossword-print-number': `${Math.min(8, printCellSize * 0.4)}px`,
  } as CSSProperties;

  function resetBoard() {
    setInputs({});
    setCheckedStatus({});
    setCheckMessage('');
    setSelectedCell(null);
  }

  function handleSelectPack(id: string) {
    if (id !== selectedPackId) {
      setSelectedPackId(id);
      resetBoard();
    }
    if (linked) {
      setPickerOpen(false);
      pickerSummary.current?.focus();
    }
  }

  function hasWord(r: number, c: number, direction: Direction) {
    return direction === 'across'
      ? !!(crossword.grid[r][c - 1] || crossword.grid[r][c + 1])
      : !!(crossword.grid[r - 1]?.[c] || crossword.grid[r + 1]?.[c]);
  }

  function focusCell(input: HTMLInputElement, r: number, c: number) {
    setSelectedCell({ r, c });
    setDirection(current => hasWord(r, c, current) ? current : oppositeDirection[current]);
    input.select();
  }

  function switchDirection(r: number, c: number) {
    if (hasWord(r, c, 'across') && hasWord(r, c, 'down')) {
      setDirection(current => oppositeDirection[current]);
    }
  }

  function stepInWord(r: number, c: number, step: number) {
    const nextRow = direction === 'down' ? r + step : r;
    const nextCol = direction === 'across' ? c + step : c;
    cells.current.get([nextRow, nextCol].join(','))?.focus();
  }

  function setLetter(r: number, c: number, letter: string) {
    const key = [r, c].join(',');
    setInputs(prev => ({ ...prev, [key]: letter }));
    setCheckMessage('');
    setCheckedStatus(prev => {
      if (!(key in prev)) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
    if (letter) stepInWord(r, c, 1);
  }

  function moveFocus(r: number, c: number, dr: number, dc: number) {
    let nr = r + dr;
    let nc = c + dc;
    while (
      nr >= 0 &&
      nr < crossword.rows &&
      nc >= 0 &&
      nc < crossword.cols
    ) {
      if (crossword.grid[nr][nc]) {
        cells.current.get([nr, nc].join(','))?.focus();
        return;
      }
      nr += dr;
      nc += dc;
    }
  }

  function handleKeyDown(
    e: KeyboardEvent<HTMLInputElement>,
    r: number,
    c: number,
  ) {
    if (e.nativeEvent.isComposing || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === 'Enter') {
      e.preventDefault();
      switchDirection(r, c);
      return;
    }
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      moveFocus(r, c, 0, 1);
      return;
    }
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      moveFocus(r, c, 0, -1);
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      moveFocus(r, c, 1, 0);
      return;
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      moveFocus(r, c, -1, 0);
      return;
    }
    if (e.key === 'Backspace') {
      e.preventDefault();
      if (inputs[[r, c].join(',')]) setLetter(r, c, '');
      else stepInWord(r, c, -1);
      return;
    }
    if (/^[a-z]$/i.test(e.key)) {
      e.preventDefault();
      setLetter(r, c, e.key.toUpperCase());
    }
  }

  function handleCheckAnswers() {
    const nextStatus: Record<string, 'correct' | 'wrong'> = {};
    let totalLetters = 0;
    let correctLetters = 0;

    for (let r = 0; r < crossword.rows; r += 1) {
      for (let c = 0; c < crossword.cols; c += 1) {
        const target = crossword.grid[r][c];
        if (!target) continue;
        totalLetters += 1;
        const val = (inputs[`${r},${c}`] || '').toUpperCase();
        if (val === target) {
          nextStatus[`${r},${c}`] = 'correct';
          correctLetters += 1;
        } else if (val) {
          nextStatus[`${r},${c}`] = 'wrong';
        }
      }
    }

    setCheckedStatus(nextStatus);
    const entered = Object.keys(nextStatus).length;
    setCheckMessage(entered
      ? `${correctLetters} of ${entered} entered ${entered === 1 ? 'letter is' : 'letters are'} correct.`
      : 'Enter letters before checking your answers.');

    if (
      mode === 'curated' &&
      totalLetters > 0 &&
      correctLetters === totalLetters &&
      !isCompleted(activePack.id)
    ) {
      markComplete(activePack.id);
    }
  }

  function handleRevealCell() {
    if (!selectedCell) return;
    const target = crossword.grid[selectedCell.r]?.[selectedCell.c];
    if (!target) return;
    const key = `${selectedCell.r},${selectedCell.c}`;
    setInputs((prev) => ({ ...prev, [key]: target }));
    setCheckedStatus((prev) => ({ ...prev, [key]: 'correct' }));
    setCheckMessage('');
  }

  const allCorrect = useMemo(() => {
    let count = 0;
    for (let r = 0; r < crossword.rows; r += 1) {
      for (let c = 0; c < crossword.cols; c += 1) {
        const target = crossword.grid[r][c];
        if (!target) continue;
        count += 1;
        if ((inputs[`${r},${c}`] || '').toUpperCase() !== target) {
          return false;
        }
      }
    }
    return count > 0;
  }, [crossword, inputs]);

  const phaseInfo = PHASE_MAP[activeConfig.phase];

  return (
    <div className="space-y-4">
      <div className="no-print">
        <h1 className="font-display text-3xl font-bold text-slate-900">
          {focused ? activeConfig.title : 'Crossword Puzzles'}
        </h1>
        <p className="mt-1 text-slate-600">Choose a tile, then type to fill the word. Use arrow keys to move.</p>
      </div>

      <div className="no-print rounded-2xl border border-amber-200/80 bg-white p-4 sm:p-5 shadow-sm space-y-4">
        <details open={pickerOpen} onToggle={event => setPickerOpen(event.currentTarget.open)}>
          <summary ref={pickerSummary} className="cursor-pointer text-sm font-semibold text-teal-900">Browse crosswords or make your own</summary>
          <div className="mt-3 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                aria-pressed={mode === 'curated'}
                onClick={() => {
                  if (mode === 'curated') return;
                  setMode('curated');
                  resetBoard();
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
                  resetBoard();
                }}
                className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
                  mode === 'custom'
                    ? 'bg-slate-900 text-white'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-amber-50'
                }`}
              >
                <Wand2 className="h-4 w-4" />
                Custom Builder
              </button>
            </div>
            {mode === 'curated' ? (
              <>
                <div className="flex flex-wrap items-center gap-2">
                  <label htmlFor="crossword-grade" className="text-sm font-semibold text-slate-700">Grade range</label>
                  <select id="crossword-grade" value={phaseFilter} onChange={event => setPhaseFilter(event.target.value)}
                    className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm">
                    <option value="">All grades</option>
                    {PHASES.filter(({ id }) => CROSSWORD_PACKS.some(pack => pack.phase === id)).map(({ id, gradeRange }) => (
                      <option key={id} value={id}>{gradeRange}</option>
                    ))}
                  </select>
                </div>
                <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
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
                        className={`text-left rounded-xl border p-3.5 transition-all ${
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
                        <div className="mt-1.5 font-display font-bold text-slate-900">
                          {pack.title}
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5">
                          {pack.description}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </>
            ) : (
              <div className="space-y-3">
                <div className="flex flex-col sm:flex-row gap-3 sm:items-end">
                  <div className="flex-1">
                    <label htmlFor="crossword-title" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                      Puzzle Title
                    </label>
                    <input
                      id="crossword-title"
                      type="text"
                      value={customTitle}
                      onChange={(e) => setCustomTitle(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <button
                    type="button"
                    ref={addWordButton}
                    onClick={() => {
                      editedRow.current = customEntries.length;
                      setCustomEntries((prev) => [...prev, { word: '', clue: '' }]);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <Plus className="h-4 w-4" />
                    Add Word
                  </button>
                </div>

                <div ref={entryList} className="space-y-3 sm:max-h-60 sm:overflow-y-auto sm:pr-1">
                  {customEntries.map((entry, idx) => (
                    <div key={idx} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)_auto]">
                      <input
                        type="text"
                        value={entry.word}
                        aria-label={`Word ${idx + 1}`}
                        placeholder="WORD"
                        onChange={(e) => {
                          const val = e.target.value;
                          setCustomEntries((prev) =>
                            prev.map((item, i) =>
                              i === idx ? { ...item, word: val } : item,
                            ),
                          );
                          resetBoard();
                        }}
                        className="min-w-0 rounded-lg border border-slate-300 px-2.5 py-1.5 text-sm font-mono uppercase"
                      />
                      <input
                        type="text"
                        value={entry.clue}
                        aria-label={`Clue ${idx + 1}`}
                        placeholder="Clue description..."
                        onChange={(e) => {
                          const val = e.target.value;
                          setCustomEntries((prev) =>
                            prev.map((item, i) =>
                              i === idx ? { ...item, clue: val } : item,
                            ),
                          );
                        }}
                        className="min-w-0 rounded-lg border border-slate-300 px-2.5 py-1.5 text-sm"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          editedRow.current = Math.min(idx, customEntries.length - 2);
                          setCustomEntries(prev => prev.filter((_, i) => i !== idx));
                          resetBoard();
                        }}
                        className="col-start-2 row-span-2 row-start-1 grid min-h-11 min-w-11 place-items-center rounded-lg text-slate-600 hover:text-rose-700 sm:col-start-3 sm:row-span-1"
                        aria-label={`Remove word ${idx + 1}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </details>

        {crossword.unplacedWords.length > 0 && (
          <p role="status" className="break-words rounded-xl border border-amber-300 bg-amber-50 p-3 text-sm text-amber-950">
            These words could not connect to the crossword. Try words that share letters.
            {' '}<strong>{crossword.unplacedWords.join(', ')}</strong>
          </p>
        )}
        {mode === 'custom' && crossword.rows === 0 && (
          <p role="status" className="text-sm text-slate-700">Add a word with at least two letters to build a crossword.</p>
        )}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCheckAnswers}
              disabled={crossword.rows === 0}
              className="inline-flex items-center gap-1.5 rounded-xl bg-teal-800 px-3.5 py-2 text-sm font-semibold text-white hover:bg-teal-900 disabled:opacity-50"
            >
              <CheckCircle2 className="h-4 w-4" />
              Check Answers
            </button>
            <button
              type="button"
              onClick={handleRevealCell}
              disabled={!selectedCell}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
            >
              <Eye className="h-4 w-4" />
              Reveal Letter
            </button>
            <button
              type="button"
              onClick={resetBoard}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              <RotateCcw className="h-4 w-4" />
              Clear
            </button>
            <span className="text-xs font-semibold text-slate-500 ml-1">
              Typing: <strong className="uppercase">{direction}</strong> (tap the active intersection again or press Enter to switch)
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={includeAnswerKey}
                onChange={(e) => setIncludeAnswerKey(e.target.checked)}
                className="rounded border-slate-300"
              />
              Include answer key when printing
            </label>
            <button
              type="button"
              onClick={() => window.print()}
              disabled={crossword.rows === 0}
              className="inline-flex items-center gap-2 rounded-xl bg-rose-800 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-rose-900 disabled:opacity-50"
            >
              <Printer className="h-4 w-4" />
              Print Crossword
            </button>
          </div>
        </div>
        <p role="status" className="text-sm font-semibold text-slate-700">{!allCorrect && checkMessage}</p>
      </div>

      {allCorrect && (
        <div role="status" className="no-print flex items-center gap-2.5 rounded-2xl border border-emerald-300 bg-emerald-50 p-4 text-emerald-900">
          <Sparkles className="h-5 w-5 text-emerald-600 shrink-0" />
          <div className="font-display font-bold">
            Crossword complete! Every letter is correct!
          </div>
        </div>
      )}

      {/* Printable Crossword Sheet */}
      <section className="print-clean-card rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm">
        <div className={`flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4 mb-6 ${focused ? 'hidden print:flex' : 'flex'}`}>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                KBS Learn • Crossword Puzzle
              </span>
              {mode === 'curated' && <span
                className={`rounded-full border px-2 py-0.5 text-[11px] font-bold ${phaseInfo.badgeClass}`}
              >
                {phaseInfo.gradeRange}
              </span>}
            </div>
            <h2 className="font-display text-2xl font-bold text-slate-900">
              {activeConfig.title}
            </h2>
          </div>

          <div className="text-sm text-slate-600 space-y-1 min-w-[190px]">
            <div>Name: _______________________</div>
            <div>Date: ________________________</div>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[auto_1fr] items-start">
          {/* Crossword Grid */}
          <div className="flex overflow-x-auto print:overflow-visible">
            <div
              className="mx-auto inline-grid shrink-0 gap-0.5 rounded-lg bg-slate-900 p-1 print:gap-0"
              role="group"
              aria-label="Crossword grid"
              style={gridStyle}
            >
              {crossword.grid.map((row, r) =>
                row.map((letter, c) => {
                  const key = `${r},${c}`;
                  if (!letter) {
                    return (
                      <div
                        key={key}
                        className={`h-8 w-8 bg-slate-900 sm:h-9 sm:w-9 ${printCellClass}`}
                      />
                    );
                  }

                  const num = crossword.cellNumbers[r][c];
                  const isSelected =
                    selectedCell?.r === r && selectedCell?.c === c;
                  const isTabStop = selectedCell ? isSelected : r === firstRow && c === firstColumn;
                  const status = checkedStatus[key];

                  return (
                    <div
                      key={key}
                      className={`relative flex h-8 w-8 cursor-pointer items-center justify-center bg-white sm:h-9 sm:w-9 print:border-[0.5px] print:border-slate-400 print:bg-white print:ring-0 ${printCellClass} ${
                        isSelected
                          ? 'ring-2 ring-inset ring-amber-500 bg-amber-50'
                          : status === 'correct'
                            ? 'bg-emerald-50'
                            : status === 'wrong'
                              ? 'bg-rose-50'
                              : ''
                      }`}
                    >
                      {num !== null && (
                        <span className="pointer-events-none absolute top-0.5 left-0.5 text-[9px] font-bold leading-none text-slate-600 print:text-[length:var(--crossword-print-number)]">
                          {num}
                        </span>
                      )}
                      <input
                        type="text"
                        tabIndex={isTabStop ? 0 : -1}
                        ref={input => {
                          if (input) cells.current.set(key, input);
                          else cells.current.delete(key);
                        }}
                        autoComplete="off"
                        spellCheck={false}
                        value={inputs[key] || ''}
                        onFocus={event => focusCell(event.currentTarget, r, c)}
                        onPointerDown={event => {
                          if (event.button === 0 && document.activeElement === event.currentTarget) switchDirection(r, c);
                        }}
                        onClick={event => event.currentTarget.select()}
                        onKeyDown={event => handleKeyDown(event, r, c)}
                        onChange={event => {
                          const value = event.currentTarget.value;
                          const letter = value.replace(/[^a-z]/gi, '').slice(-1).toUpperCase();
                          if (letter || !value) setLetter(r, c, letter);
                        }}
                        aria-label={`Row ${r + 1} Column ${c + 1}`}
                        aria-description={status && (status === 'correct' ? 'Correct letter' : 'Incorrect letter')}
                        className="h-full w-full bg-transparent pt-1 text-center font-display text-base font-bold uppercase text-slate-900 focus:outline-none print:hidden"
                      />
                    </div>
                  );
                }),
              )}
            </div>
          </div>

          {/* Clues */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            <div>
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-slate-700 border-b border-slate-200 pb-1.5 mb-2.5">
                Across
              </h3>
              <ol className="space-y-1.5 text-sm text-slate-700">
                {crossword.acrossClues.map((clue) => (
                  <li key={`a-${clue.number}`} className="flex gap-2">
                    <span className="font-display font-bold text-slate-900 w-6 shrink-0">
                      {clue.number}.
                    </span>
                    <span>
                      {clue.clue}{' '}
                      <span className="text-xs text-slate-400">
                        ({clue.word.length})
                      </span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-slate-700 border-b border-slate-200 pb-1.5 mb-2.5">
                Down
              </h3>
              <ol className="space-y-1.5 text-sm text-slate-700">
                {crossword.downClues.map((clue) => (
                  <li key={`d-${clue.number}`} className="flex gap-2">
                    <span className="font-display font-bold text-slate-900 w-6 shrink-0">
                      {clue.number}.
                    </span>
                    <span>
                      {clue.clue}{' '}
                      <span className="text-xs text-slate-400">
                        ({clue.word.length})
                      </span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Printable Answer Key */}
      {includeAnswerKey && (
        <section className="hidden print-only print-page-break rounded-2xl border border-slate-300 bg-white p-6">
          <div className="border-b border-slate-200 pb-3 mb-5">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
              KBS Learn • Answer Key
            </div>
            <h2 className="font-display text-xl font-bold text-slate-900">
              {activeConfig.title} — Solution
            </h2>
          </div>

          <div className="flex justify-center">
            <div
              className="inline-grid gap-0.5 bg-slate-900 p-1 print:gap-0"
              style={gridStyle}
            >
              {crossword.grid.map((row, r) =>
                row.map((letter, c) =>
                  letter ? (
                    <div
                      key={`ak-${r}-${c}`}
                      className={`relative flex h-7 w-7 items-center justify-center bg-white font-display text-xs font-bold text-slate-900 print:border-[0.5px] print:border-slate-400 print:text-[length:var(--crossword-print-letter)] ${printCellClass}`}
                    >
                      {crossword.cellNumbers[r][c] !== null && (
                        <span className="absolute top-0.5 left-0.5 text-[8px] leading-none text-slate-500 print:text-[length:var(--crossword-print-number)]">
                          {crossword.cellNumbers[r][c]}
                        </span>
                      )}
                      {letter}
                    </div>
                  ) : (
                    <div key={`ak-${r}-${c}`} className={`h-7 w-7 bg-slate-900 ${printCellClass}`} />
                  ),
                ),
              )}
            </div>
          </div>
        </section>
      )}
      {mode === 'curated' && <RelatedActivities phase={activePack.phase} activityId={activePack.id} />}
    </div>
  );
}

export default CrosswordsPage;
