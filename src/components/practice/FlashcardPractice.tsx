import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Layers,
  RotateCcw,
  Shuffle,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { FLASHCARD_DECKS, type Flashcard, type FlashcardDeck } from '../../data/flashcards';
import { PHASES, PHASE_MAP } from '../../data/phases';
import { useProgress } from '../../hooks/useProgress';
import type { PhaseId } from '../../types/curriculum';

function shuffleCards(cards: Flashcard[]): Flashcard[] {
  const copy = [...cards];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function FlashcardPractice({
  initialPhase = 'all',
  focusedDeck,
}: {
  initialPhase?: PhaseId | 'all';
  focusedDeck?: FlashcardDeck;
}) {
  const [selectedPhase, setSelectedPhase] = useState<PhaseId | 'all'>(initialPhase);
  const [selectedDeck, setSelectedDeck] = useState<FlashcardDeck | null>(focusedDeck ?? null);
  const [isShuffled, setIsShuffled] = useState(false);

  const [studyCards, setStudyCards] = useState<Flashcard[]>(focusedDeck?.cards ?? []);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [gotItCount, setGotItCount] = useState(0);
  const [missedCards, setMissedCards] = useState<Flashcard[]>([]);
  const [isSummary, setIsSummary] = useState(false);
  const cardButton = useRef<HTMLButtonElement>(null);
  const summaryHeading = useRef<HTMLHeadingElement>(null);
  const moveFocus = useRef(false);

  const { isCompleted, markComplete } = useProgress();

  const speechAvailable =
    typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;

  useLayoutEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    const target = isSummary ? summaryHeading.current : cardButton.current;
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({ block: 'start' });
  }, [currentIndex, isSummary, studyCards]);

  const filteredDecks = useMemo(() => {
    if (selectedPhase === 'all') return FLASHCARD_DECKS;
    return FLASHCARD_DECKS.filter((deck) => deck.phase === selectedPhase);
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
      utterance.rate = 0.92;
      window.speechSynthesis.speak(utterance);
    },
    [speechAvailable],
  );

  const startDeck = useCallback(
    (deck: FlashcardDeck, shuffleEnabled: boolean, customCards?: Flashcard[]) => {
      stopSpeech();
      moveFocus.current = true;
      const base = customCards ?? deck.cards;
      const ordered = shuffleEnabled ? shuffleCards(base) : [...base];
      setSelectedDeck(deck);
      setStudyCards(ordered);
      setCurrentIndex(0);
      setIsFlipped(false);
      setGotItCount(0);
      setMissedCards([]);
      setIsSummary(false);
    },
    [stopSpeech],
  );

  const handleToggleShuffle = () => {
    const nextShuffled = !isShuffled;
    setIsShuffled(nextShuffled);
    if (selectedDeck) {
      startDeck(selectedDeck, nextShuffled);
    }
  };

  const handleResetDeck = () => {
    if (selectedDeck) {
      startDeck(selectedDeck, isShuffled);
    }
  };

  const handleBackToDecks = () => {
    stopSpeech();
    setSelectedDeck(null);
    setIsSummary(false);
  };

  const currentCard = studyCards[currentIndex];

  const handleFlip = useCallback(() => {
    stopSpeech();
    setIsFlipped((prev) => !prev);
  }, [stopSpeech]);

  const handleMarkCard = useCallback(
    (mastered: boolean) => {
      if (!selectedDeck || !currentCard || isSummary) return;
      stopSpeech();
      moveFocus.current = true;

      if (mastered) {
        setGotItCount((prev) => prev + 1);
      } else {
        setMissedCards((prev) => [...prev, currentCard]);
      }

      if (currentIndex + 1 >= studyCards.length) {
        setIsSummary(true);
        const progressId = `flashcard-${selectedDeck.id}`;
        if (!isCompleted(progressId)) {
          markComplete(progressId);
        }
      } else {
        setCurrentIndex((prev) => prev + 1);
        setIsFlipped(false);
      }
    },
    [
      selectedDeck,
      currentCard,
      isSummary,
      stopSpeech,
      currentIndex,
      studyCards.length,
      isCompleted,
      markComplete,
    ],
  );

  // Spacebar flips the active flashcard
  useEffect(() => {
    if (!selectedDeck || isSummary) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.code !== 'Space') return;
      if (e.target instanceof HTMLElement &&
          e.target.closest('a, button, input, textarea, select, [role="button"], [contenteditable="true"]')) {
        return;
      }
      e.preventDefault();
      handleFlip();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedDeck, isSummary, handleFlip]);

  useEffect(() => {
    return () => stopSpeech();
  }, [stopSpeech]);

  // Deck selector view
  if (!selectedDeck) {
    return (
      <div className="space-y-6">
        {/* Phase Filter Pills */}
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter flashcard decks by phase"
        >
          <button
            type="button"
            onClick={() => setSelectedPhase('all')}
            aria-pressed={selectedPhase === 'all'}
            className={`px-3.5 py-1.5 rounded-full text-sm font-semibold border transition cursor-pointer ${
              selectedPhase === 'all'
                ? 'bg-[#E85D4A] text-white border-[#E85D4A] shadow-sm'
                : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
            }`}
          >
            All Phases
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
                    ? 'bg-[#E85D4A] text-white border-[#E85D4A] shadow-sm'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                {phase.shortName}
              </button>
            );
          })}
        </div>

        {/* Deck Grid */}
        {filteredDecks.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
            <Layers className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <p className="text-slate-700 font-semibold">
              No flashcard decks in this phase yet.
            </p>
            <p className="text-sm text-slate-500 mt-1">
              Try selecting All Phases or Phase 1–2 to practice available decks.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredDecks.map((deck) => {
              const phaseInfo = PHASE_MAP[deck.phase];
              const completed = isCompleted(`flashcard-${deck.id}`);
              return (
                <button
                  key={deck.id}
                  type="button"
                  onClick={() => startDeck(deck, isShuffled)}
                  className="text-left rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-md hover:border-[#2A9D8F]/50 transition group cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${phaseInfo.badgeClass}`}
                      >
                        {phaseInfo.shortName} · {phaseInfo.gradeRange}
                      </span>
                      {completed && (
                        <span
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#2A9D8F] bg-teal-50 border border-teal-200 px-2.5 py-0.5 rounded-full"
                          title="Deck completed"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Done
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#E85D4A] transition">
                      {deck.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                      {deck.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-sm">
                    <span className="font-medium text-slate-500">
                      {deck.cards.length} cards
                    </span>
                    <span className="font-semibold text-[#2A9D8F] group-hover:translate-x-0.5 transition-transform">
                      Study Deck →
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  const phaseInfo = PHASE_MAP[selectedDeck.phase];
  const progressPercent =
    studyCards.length > 0
      ? Math.round(((isSummary ? studyCards.length : currentIndex + 1) / studyCards.length) * 100)
      : 0;

  return (
    <div className="space-y-5">
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center gap-3">
        {!focusedDeck && <button
          type="button"
          onClick={handleBackToDecks}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-slate-900 px-3 py-1.5 rounded-lg hover:bg-slate-100 transition cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          All Decks
        </button>}

        <div className="ml-auto flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleToggleShuffle}
            aria-pressed={isShuffled}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold border transition cursor-pointer ${
              isShuffled
                ? 'bg-[#2A9D8F] text-white border-[#2A9D8F]'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <Shuffle className="w-4 h-4" />
            Shuffle {isShuffled ? 'On' : 'Off'}
          </button>

          <button
            type="button"
            onClick={handleResetDeck}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 transition cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </button>
        </div>
      </div>

      {/* Deck Header & Progress Bar */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2.5">
            <h2 className="text-xl font-bold text-slate-900">{selectedDeck.title}</h2>
            <span
              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${phaseInfo.badgeClass}`}
            >
              {phaseInfo.shortName}
            </span>
          </div>
          <span className="text-sm font-semibold text-slate-600">
            {isSummary
              ? `Completed ${studyCards.length} of ${studyCards.length}`
              : `Card ${currentIndex + 1} of ${studyCards.length}`}
          </span>
        </div>

        <div
          className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden"
          role="progressbar"
          aria-label="Flashcard progress"
          aria-valuetext={isSummary
            ? `${studyCards.length} cards reviewed`
            : `Card ${currentIndex + 1} of ${studyCards.length}`}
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

      {/* Study Stage or Summary */}
      {isSummary ? (
        <div className="rounded-2xl border border-teal-200 bg-gradient-to-br from-teal-50 to-white p-8 text-center shadow-sm space-y-5">
          <div className="w-14 h-14 rounded-2xl bg-[#2A9D8F]/15 text-[#2A9D8F] flex items-center justify-center mx-auto">
            <Sparkles className="w-7 h-7" />
          </div>
          <div>
            <h3 ref={summaryHeading} tabIndex={-1} className="scroll-mt-24 text-2xl font-bold text-slate-900">Deck Complete!</h3>
            <p className="text-slate-600 mt-1">
              You mastered{' '}
              <span className="font-bold text-[#2A9D8F]">{gotItCount}</span> of{' '}
              <span className="font-bold text-slate-800">{studyCards.length}</span>{' '}
              cards in this session.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            {missedCards.length > 0 && (
              <button
                type="button"
                onClick={() => startDeck(selectedDeck, isShuffled, missedCards)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-[#E85D4A] text-white hover:bg-[#d64e3c] shadow-sm transition cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Review Missed Cards ({missedCards.length})
              </button>
            )}
            <button
              type="button"
              onClick={() => startDeck(selectedDeck, isShuffled)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-[#2A9D8F] text-white hover:bg-[#23867a] shadow-sm transition cursor-pointer"
            >
              Restart Deck
            </button>
            {!focusedDeck && <button
              type="button"
              onClick={handleBackToDecks}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 transition cursor-pointer"
            >
              Choose Another Deck
            </button>}
          </div>
        </div>
      ) : (
        currentCard && (
          <div className="space-y-5">
            {/* Large Clickable Flip Card */}
            <div className="relative">
              <button
                ref={cardButton}
                type="button"
                onClick={handleFlip}
                aria-label={isFlipped ? `Back of card: ${currentCard.back}. Flip card.` : `Front of card: ${currentCard.front}. Flip card.`}
                className={`relative flex min-h-[260px] w-full scroll-mt-24 cursor-pointer select-none flex-col items-center justify-center rounded-3xl border-2 p-6 text-center shadow-sm transition-all hover:shadow-md focus:outline-none focus:ring-4 focus:ring-[#2A9D8F]/25 sm:min-h-[300px] sm:p-10 ${
                  isFlipped ? 'border-[#2A9D8F]/50 bg-teal-50/70' : 'border-slate-200 bg-white hover:border-[#E85D4A]/40'
                }`}
              >
                <span className={`absolute left-5 top-4 rounded-full px-2.5 py-1 text-xs font-bold uppercase tracking-wider ${
                  isFlipped ? 'bg-[#2A9D8F]/15 text-[#2A9D8F]' : 'bg-slate-100 text-slate-500'
                }`}>{isFlipped ? 'Answer' : 'Front'}</span>
                <span className="mt-4 block max-w-xl space-y-3">
                  <span className="block break-words text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
                    {isFlipped ? currentCard.back : currentCard.front}
                  </span>
                  {isFlipped && currentCard.hint && (
                    <span className="block pt-2 text-base font-medium text-slate-600 sm:text-lg">
                      Hint: {currentCard.hint}
                    </span>
                  )}
                </span>
                <span className="absolute bottom-4 text-xs font-medium text-slate-500">
                  Select the card or press Space to flip
                </span>
              </button>

              {speechAvailable && (
                <button
                  type="button"
                  onClick={() => speakText(isFlipped ? currentCard.back : currentCard.front)}
                  aria-label="Read aloud"
                  className="absolute top-4 right-5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-slate-100 hover:bg-[#E85D4A] hover:text-white text-slate-700 transition cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                  Read Aloud
                </button>
              )}

            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => handleMarkCard(false)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm sm:text-base font-semibold bg-white text-[#E85D4A] border-2 border-[#E85D4A]/30 hover:border-[#E85D4A] hover:bg-rose-50 transition cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Practice Again ↺
              </button>

              <button
                type="button"
                onClick={() => handleMarkCard(true)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm sm:text-base font-semibold bg-[#2A9D8F] text-white hover:bg-[#23867a] shadow-sm transition cursor-pointer"
              >
                <Check className="w-4 h-4" />
                Got It ✓
              </button>
            </div>
          </div>
        )
      )}
    </div>
  );
}
