import { useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eraser,
  Flame,
  Lightbulb,
  RotateCcw,
  SkipForward,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { SPELLING_PACKS } from '../../data/spellingPacks';
import { PHASES, PHASE_MAP } from '../../data/phases';
import { useProgress } from '../../hooks/useProgress';
import type { PhaseId, SpellingPack } from '../../types/curriculum';

function scrambleWord(word: string): string[] {
  const letters = word.toUpperCase().split('');
  if (letters.length <= 1) return letters;

  const target = letters.join('');
  let shuffled = [...letters];

  for (let attempt = 0; attempt < 25; attempt++) {
    shuffled = [...letters];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    if (shuffled.join('') !== target) {
      return shuffled;
    }
  }

  // Fallback: swap the first two differing characters
  for (let i = 1; i < shuffled.length; i++) {
    if (shuffled[i] !== shuffled[0]) {
      [shuffled[0], shuffled[i]] = [shuffled[i], shuffled[0]];
      break;
    }
  }
  return shuffled;
}

export function WordScrambleLab({
  initialPhase = 'all',
  focusedPack,
}: {
  initialPhase?: PhaseId | 'all';
  focusedPack?: SpellingPack;
}) {
  const [selectedPhase, setSelectedPhase] = useState<PhaseId | 'all'>(initialPhase);
  const [selectedPack, setSelectedPack] = useState<SpellingPack | null>(focusedPack ?? null);
  const [wordIndex, setWordIndex] = useState(0);
  const [scrambledLetters, setScrambledLetters] = useState<string[]>(() => (
    focusedPack ? scrambleWord(focusedPack.words[0].word) : []
  ));
  const [placedTileIndices, setPlacedTileIndices] = useState<number[]>([]);
  const [solvedWordIndices, setSolvedWordIndices] = useState<number[]>([]);
  const [streak, setStreak] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [wordSolved, setWordSolved] = useState(false);
  const [attemptError, setAttemptError] = useState(false);
  const [packComplete, setPackComplete] = useState(false);
  const wordHeading = useRef<HTMLHeadingElement>(null);
  const summaryHeading = useRef<HTMLHeadingElement>(null);
  const solvedFeedback = useRef<HTMLDivElement>(null);
  const focusOnUpdate = useRef<'word' | 'feedback' | 'summary' | null>(null);
  const feedbackId = useId();
  const letterHelpId = useId();
  const focusedPackId = focusedPack?.id;

  const { isCompleted, markComplete } = useProgress();

  const speechAvailable =
    typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;

  useEffect(() => {
    if (focusedPackId) wordHeading.current?.focus({ preventScroll: true });
  }, [focusedPackId]);

  useLayoutEffect(() => {
    const nextFocus = focusOnUpdate.current;
    if (!nextFocus) return;
    focusOnUpdate.current = null;
    const targets = { word: wordHeading, feedback: solvedFeedback, summary: summaryHeading };
    const target = targets[nextFocus].current;
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({ block: nextFocus === 'feedback' ? 'nearest' : 'start' });
  }, [scrambledLetters, wordSolved, packComplete]);

  const filteredPacks = useMemo(() => {
    if (selectedPhase === 'all') return SPELLING_PACKS;
    return SPELLING_PACKS.filter((pack) => pack.phase === selectedPhase);
  }, [selectedPhase]);

  const stopSpeech = useCallback(() => {
    if (speechAvailable) {
      window.speechSynthesis.cancel();
    }
  }, [speechAvailable]);

  const speakText = useCallback(
    (text: string) => {
      if (!speechAvailable || !text.trim()) return;
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    },
    [speechAvailable],
  );

  const loadWord = useCallback((pack: SpellingPack, index: number) => {
    const entry = pack.words[index];
    focusOnUpdate.current = 'word';
    setWordIndex(index);
    setScrambledLetters(scrambleWord(entry.word));
    setPlacedTileIndices([]);
    setShowHint(false);
    setWordSolved(false);
    setAttemptError(false);
  }, []);

  const startPack = useCallback(
    (pack: SpellingPack) => {
      stopSpeech();
      setSelectedPack(pack);
      setSolvedWordIndices([]);
      setStreak(0);
      setPackComplete(false);
      loadWord(pack, 0);
    },
    [loadWord, stopSpeech],
  );

  const handleBackToPacks = () => {
    stopSpeech();
    setSelectedPack(null);
    setPackComplete(false);
  };

  const currentEntry = selectedPack ? selectedPack.words[wordIndex] : null;
  const targetWord = currentEntry ? currentEntry.word.toUpperCase() : '';

  const evaluatePlacement = useCallback(
    (nextPlaced: number[]) => {
      if (!selectedPack || !currentEntry) return;
      if (nextPlaced.length < targetWord.length) {
        setAttemptError(false);
        return;
      }

      const attempt = nextPlaced.map((idx) => scrambledLetters[idx]).join('');
      if (attempt === targetWord) {
        stopSpeech();
        focusOnUpdate.current = 'feedback';
        setWordSolved(true);
        setAttemptError(false);
        setStreak((prev) => prev + 1);

        const updated = solvedWordIndices.includes(wordIndex) ? solvedWordIndices : [...solvedWordIndices, wordIndex];
        setSolvedWordIndices(updated);
        const progressId = `spelling-${selectedPack.id}`;
        if (updated.length === selectedPack.words.length && !isCompleted(progressId)) markComplete(progressId);
      } else {
        setAttemptError(true);
        setStreak(0);
      }
    },
    [
      selectedPack,
      currentEntry,
      targetWord,
      scrambledLetters,
      wordIndex,
      solvedWordIndices,
      stopSpeech,
      isCompleted,
      markComplete,
    ],
  );

  const handlePlaceTile = useCallback(
    (tileIdx: number) => {
      if (wordSolved || placedTileIndices.includes(tileIdx)) return;
      if (placedTileIndices.length >= targetWord.length) return;

      const nextPlaced = [...placedTileIndices, tileIdx];
      setPlacedTileIndices(nextPlaced);
      evaluatePlacement(nextPlaced);
    },
    [wordSolved, placedTileIndices, targetWord.length, evaluatePlacement],
  );

  const handleRemoveSlot = useCallback(
    (slotIdx: number) => {
      if (wordSolved) return;
      if (slotIdx >= placedTileIndices.length) return;
      const nextPlaced = placedTileIndices.filter((_, idx) => idx !== slotIdx);
      setPlacedTileIndices(nextPlaced);
      setAttemptError(false);
      wordHeading.current?.focus({ preventScroll: true });
    },
    [wordSolved, placedTileIndices],
  );

  const handleClear = useCallback(() => {
    if (wordSolved) return;
    setPlacedTileIndices([]);
    setAttemptError(false);
    wordHeading.current?.focus({ preventScroll: true });
  }, [wordSolved]);

  const handleNextWord = useCallback(() => {
    if (!selectedPack) return;
    stopSpeech();

    if (solvedWordIndices.length === selectedPack.words.length) {
      focusOnUpdate.current = 'summary';
      setPackComplete(true);
      return;
    }

    // Find next unsolved word, or wrap around
    const total = selectedPack.words.length;
    for (let offset = 1; offset <= total; offset++) {
      const candidate = (wordIndex + offset) % total;
      if (!solvedWordIndices.includes(candidate)) {
        loadWord(selectedPack, candidate);
        return;
      }
    }

  }, [selectedPack, stopSpeech, solvedWordIndices, wordIndex, loadWord]);

  const handleSkipWord = useCallback(() => {
    setStreak(0);
    handleNextWord();
  }, [handleNextWord]);

  const handleHint = useCallback(() => {
    if (!currentEntry || wordSolved) return;
    if (!showHint) {
      setShowHint(true);
      return;
    }

    // Reveal the next correct letter in sequence
    let matchPrefixLen = 0;
    while (
      matchPrefixLen < placedTileIndices.length &&
      scrambledLetters[placedTileIndices[matchPrefixLen]] === targetWord[matchPrefixLen]
    ) {
      matchPrefixLen++;
    }

    if (matchPrefixLen >= targetWord.length) return;

    const basePlaced = placedTileIndices.slice(0, matchPrefixLen);
    const neededLetter = targetWord[matchPrefixLen];
    const availableTileIdx = scrambledLetters.findIndex(
      (letter, idx) => letter === neededLetter && !basePlaced.includes(idx),
    );

    if (availableTileIdx !== -1) {
      const nextPlaced = [...basePlaced, availableTileIdx];
      setPlacedTileIndices(nextPlaced);
      evaluatePlacement(nextPlaced);
    }
  }, [
    currentEntry,
    wordSolved,
    showHint,
    placedTileIndices,
    scrambledLetters,
    targetWord,
    evaluatePlacement,
  ]);

  function handlePuzzleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (packComplete || event.defaultPrevented || event.nativeEvent.isComposing || event.ctrlKey || event.metaKey || event.altKey) return;
    const target = event.target instanceof HTMLElement ? event.target : null;
    if (target?.closest('input, textarea, select, [contenteditable="true"]')) return;

    if (event.key === 'Enter') {
      if (wordSolved && !target?.closest('button, a, [role="button"]')) {
        event.preventDefault();
        handleNextWord();
      }
      return;
    }

    if (event.key === 'Backspace' && !wordSolved && placedTileIndices.length > 0) {
      event.preventDefault();
      setPlacedTileIndices(prev => prev.slice(0, -1));
      setAttemptError(false);
      return;
    }

    if (/^[a-zA-Z]$/.test(event.key) && !wordSolved) {
      const letter = event.key.toUpperCase();
      const availableIdx = scrambledLetters.findIndex((tile, index) => tile === letter && !placedTileIndices.includes(index));
      if (availableIdx !== -1) {
        event.preventDefault();
        wordHeading.current?.focus({ preventScroll: true });
        handlePlaceTile(availableIdx);
      }
    }
  }

  useEffect(() => {
    return () => stopSpeech();
  }, [stopSpeech]);

  // Pack Selector View
  if (!selectedPack) {
    return (
      <div className="space-y-6">
        {/* Grade filters */}
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter spelling packs by grade range"
        >
          <button
            type="button"
            onClick={() => setSelectedPhase('all')}
            aria-pressed={selectedPhase === 'all'}
            className={`px-3.5 py-1.5 rounded-full text-sm font-semibold border transition cursor-pointer ${
              selectedPhase === 'all'
                ? 'bg-rose-800 text-white border-rose-800 shadow-sm'
                : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
            }`}
          >
            All grades
          </button>
          {PHASES.map((phase) => {
            const active = selectedPhase === phase.id;
            return (
              <button
                key={phase.id}
                type="button"
                onClick={() => setSelectedPhase(phase.id)}
                aria-pressed={active}
                className={`px-3.5 py-1.5 rounded-full text-sm font-semibold border transition cursor-pointer ${
                  active
                    ? 'bg-rose-800 text-white border-rose-800 shadow-sm'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                {phase.gradeRange}
              </button>
            );
          })}
        </div>

        {/* Pack Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredPacks.map((pack) => {
            const phaseInfo = PHASE_MAP[pack.phase];
            const completed = isCompleted(`spelling-${pack.id}`);
            return (
              <button
                key={pack.id}
                type="button"
                onClick={() => startPack(pack)}
                className="text-left rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-md hover:border-[#2A9D8F]/50 transition group cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${phaseInfo.badgeClass}`}
                    >
                      {phaseInfo.gradeRange} · {pack.category}
                    </span>
                    {completed && (
                      <span
                        className="inline-flex items-center gap-1 text-xs font-semibold text-teal-800 bg-teal-50 border border-teal-200 px-2.5 py-0.5 rounded-full"
                        title="Pack completed"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Done
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-rose-800 transition">
                    {pack.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                    {pack.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-sm">
                  <span className="font-medium text-slate-500">
                    {pack.words.length} words
                  </span>
                  <span className="font-semibold text-teal-800 group-hover:translate-x-0.5 transition-transform">
                    Play Scramble →
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  const phaseInfo = PHASE_MAP[selectedPack.phase];
  const progressPercent = Math.round(
    (solvedWordIndices.length / selectedPack.words.length) * 100,
  );

  return (
    <div className="space-y-5" onKeyDown={handlePuzzleKeyDown}>
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        {!focusedPack && <button
          type="button"
          onClick={handleBackToPacks}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-slate-900 px-3 py-1.5 rounded-lg hover:bg-slate-100 transition cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          All Packs
        </button>}

        <div className="flex items-center gap-2.5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-sm font-bold">
            <Flame className="w-4 h-4 text-[#E85D4A]" />
            Streak: {streak}
          </div>
          <button
            type="button"
            onClick={() => startPack(selectedPack)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 transition cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Restart
          </button>
        </div>
      </div>

      {/* Pack Progress Header */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2.5">
            <h2 className="text-xl font-bold text-slate-900">{selectedPack.title}</h2>
            <span
              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${phaseInfo.badgeClass}`}
            >
              {phaseInfo.gradeRange}
            </span>
          </div>
          <span className="text-sm font-semibold text-slate-600">
            Solved {solvedWordIndices.length} of {selectedPack.words.length}
          </span>
        </div>

        <div
          className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden"
          role="progressbar"
          aria-label="Spelling progress"
          aria-valuetext={`${solvedWordIndices.length} of ${selectedPack.words.length} words solved`}
          aria-valuenow={progressPercent}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="h-full bg-[#2A9D8F] transition-all duration-300 rounded-full"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Pack Complete Summary or Active Game */}
      {packComplete ? (
        <div className="rounded-2xl border border-teal-200 bg-gradient-to-br from-teal-50 to-white p-8 text-center shadow-sm space-y-5">
          <div className="w-14 h-14 rounded-2xl bg-[#2A9D8F]/15 text-[#2A9D8F] flex items-center justify-center mx-auto">
            <Sparkles className="w-7 h-7" />
          </div>
          <div>
            <h3 ref={summaryHeading} tabIndex={-1} className="scroll-mt-24 text-2xl font-bold text-slate-900">Pack Complete!</h3>
            <p className="text-slate-600 mt-1">
              You unscrambled all{' '}
              <span className="font-bold text-teal-800">
                {selectedPack.words.length}
              </span>{' '}
              words in {selectedPack.title}!
            </p>
            {isCompleted(`spelling-${selectedPack.id}`) && (
              <p role="status" className="mt-2 text-sm font-semibold text-teal-800">Saved in learner progress</p>
            )}
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => startPack(selectedPack)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-teal-800 text-white hover:bg-teal-900 shadow-sm transition cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Play Again
            </button>
            {!focusedPack && <button
              type="button"
              onClick={handleBackToPacks}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 transition cursor-pointer"
            >
              Choose Another Pack
            </button>}
          </div>
        </div>
      ) : (
        currentEntry && (
          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-6">
            {/* Word Counter & Audio Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 ref={wordHeading} tabIndex={-1} aria-describedby={letterHelpId}
                className="scroll-mt-24 rounded-full bg-slate-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-slate-600">
                Word {wordIndex + 1} of {selectedPack.words.length}
              </h3>

              {speechAvailable && (
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => speakText(currentEntry.word)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold bg-rose-50 text-rose-800 border border-rose-200 hover:bg-rose-800 hover:text-white transition cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" />
                    Hear Word
                  </button>
                  {currentEntry.sentence && <button
                    type="button"
                    onClick={() => speakText(currentEntry.sentence)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold bg-teal-50 text-teal-800 border border-teal-200 hover:bg-teal-800 hover:text-white transition cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" />
                    Hear Sentence
                  </button>}
                </div>
              )}
            </div>

            {/* Hint Banner */}
            {showHint && (
              <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-sm text-amber-900 flex items-start gap-2.5">
                <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold">Hint: </span>
                  {currentEntry.hint}
                </div>
              </div>
            )}

            {/* Answer Slots */}
            <div className="space-y-2">
              <p id={letterHelpId} className="text-center text-xs font-semibold uppercase tracking-wider text-slate-600">
                Tap tiles or type letters to spell the word
              </p>
              <div
                className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 py-2"
                role="group"
                aria-label="Answer letter slots"
              >
                {Array.from({ length: targetWord.length }).map((_, slotIdx) => {
                  const tileIdx = placedTileIndices[slotIdx];
                  const letter =
                    tileIdx !== undefined ? scrambledLetters[tileIdx] : '';

                  return (
                    <button
                      key={slotIdx}
                      type="button"
                      disabled={tileIdx === undefined || wordSolved}
                      onClick={() => handleRemoveSlot(slotIdx)}
                      aria-label={
                        letter
                          ? `Slot ${slotIdx + 1}: ${letter}. Click to remove.`
                          : `Empty slot ${slotIdx + 1}`
                      }
                      className={`w-11 h-13 sm:w-13 sm:h-15 rounded-xl text-xl sm:text-2xl font-extrabold flex items-center justify-center border-2 transition ${
                        wordSolved
                          ? 'bg-teal-800 text-white border-teal-800 shadow-sm'
                          : attemptError
                            ? 'bg-rose-50 text-rose-800 border-[#E85D4A] cursor-pointer'
                            : letter
                              ? 'bg-slate-900 text-white border-slate-900 hover:bg-slate-700 cursor-pointer shadow-sm'
                              : 'bg-slate-50 text-slate-300 border-dashed border-slate-300'
                      }`}
                    >
                      {letter}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Feedback Banner */}
            {wordSolved && (
              <div ref={solvedFeedback} tabIndex={-1} role="group" aria-labelledby={feedbackId}
                className="scroll-mt-24 space-y-2 rounded-2xl border border-teal-200 bg-teal-50 p-4 text-center">
                <p id={feedbackId} className="text-base sm:text-lg font-bold text-teal-800 flex items-center justify-center gap-2">
                  <Sparkles className="w-5 h-5" />
                  Awesome! You spelled &ldquo;{currentEntry.word}&rdquo;!
                </p>
                {currentEntry.sentence && <p className="text-sm text-slate-700 italic">
                  &ldquo;{currentEntry.sentence}&rdquo;
                </p>}
              </div>
            )}
            <p role="status" className={attemptError ? 'text-center text-sm font-semibold text-rose-800' : 'sr-only'}>
              {attemptError && 'Try again. Remove a letter above, press Backspace, or choose Clear.'}
            </p>

            {/* Scrambled Tile Pool */}
            <div
              className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 pt-1"
              role="group"
              aria-label="Scrambled letter tiles"
            >
              {scrambledLetters.map((letter, tileIdx) => {
                const isUsed = placedTileIndices.includes(tileIdx);
                return (
                  <button
                    key={`${tileIdx}-${letter}`}
                    type="button"
                    disabled={isUsed || wordSolved}
                    onClick={() => {
                      wordHeading.current?.focus({ preventScroll: true });
                      handlePlaceTile(tileIdx);
                    }}
                    aria-label={`Letter ${letter}`}
                    className={`w-11 h-12 sm:w-12 sm:h-14 rounded-xl text-lg sm:text-xl font-extrabold border-2 transition ${
                      isUsed
                        ? 'bg-slate-100 text-slate-300 border-slate-200 opacity-45 cursor-default'
                        : 'bg-white text-slate-800 border-slate-300 shadow-sm hover:border-[#E85D4A] hover:text-rose-800 hover:-translate-y-0.5 cursor-pointer'
                    }`}
                  >
                    {letter}
                  </button>
                );
              })}
            </div>

            {/* Bottom Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleHint}
                  disabled={wordSolved}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100 disabled:opacity-50 transition cursor-pointer"
                >
                  <Lightbulb className="w-4 h-4" />
                  {showHint ? 'Reveal Letter' : 'Hint'}
                </button>

                <button
                  type="button"
                  onClick={handleClear}
                  disabled={wordSolved || placedTileIndices.length === 0}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 disabled:opacity-50 transition cursor-pointer"
                >
                  <Eraser className="w-4 h-4" />
                  Clear
                </button>
              </div>

              {wordSolved ? (
                <button
                  type="button"
                  onClick={handleNextWord}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-teal-800 text-white hover:bg-teal-900 shadow-sm transition cursor-pointer"
                >
                  {solvedWordIndices.length === selectedPack.words.length
                    ? 'Finish Pack'
                    : 'Next Word'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSkipWord}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition cursor-pointer"
                >
                  <SkipForward className="w-4 h-4" />
                  Skip Word
                </button>
              )}
            </div>
          </div>
        )
      )}
    </div>
  );
}
