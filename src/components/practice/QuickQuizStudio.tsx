import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  RotateCcw,
  Sparkles,
  Star,
  Volume2,
  XCircle,
} from 'lucide-react';
import { QUIZ_PACKS } from '../../data/quizPacks';
import { PHASES, PHASE_MAP } from '../../data/phases';
import { useProgress } from '../../hooks/useProgress';
import type { PhaseId, QuizPack, QuizQuestion } from '../../types/curriculum';

const CHOICE_LETTERS = ['A', 'B', 'C', 'D'] as const;

function stopSpeech() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

export function QuickQuizStudio({
  initialPhase = 'all',
  focusedPack,
  focusQuestion = false,
  onSelectQuiz,
}: {
  initialPhase?: PhaseId | 'all';
  focusedPack?: QuizPack;
  focusQuestion?: boolean;
  onSelectQuiz?: (packId: string, phase: PhaseId | 'all') => void;
}) {
  const [selectedPhase, setSelectedPhase] = useState<PhaseId | 'all'>(initialPhase);
  const [activePack, setActivePack] = useState<QuizPack | null>(focusedPack ?? null);
  const [activeQuestions, setActiveQuestions] = useState<QuizQuestion[]>(focusedPack?.questions ?? []);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [missedQuestions, setMissedQuestions] = useState<QuizQuestion[]>([]);
  const [isFinished, setIsFinished] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const feedback = useRef<HTMLDivElement>(null);
  const focusOnUpdate = useRef<'heading' | 'feedback' | null>(focusQuestion ? 'heading' : null);
  const feedbackId = useId();

  const { isCompleted, markComplete } = useProgress();

  const speechSupported =
    typeof window !== 'undefined' && 'speechSynthesis' in window;

  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, []);

  useLayoutEffect(() => {
    const nextFocus = focusOnUpdate.current;
    if (!nextFocus) return;
    focusOnUpdate.current = null;
    const target = nextFocus === 'feedback' ? feedback.current : heading.current;
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({ block: nextFocus === 'feedback' ? 'nearest' : 'start' });
  }, [activePack, activeQuestions, currentIndex, isFinished, selectedChoice]);

  const filteredPacks = useMemo(() => {
    if (selectedPhase === 'all') return QUIZ_PACKS;
    return QUIZ_PACKS.filter((pack) => pack.phase === selectedPhase);
  }, [selectedPhase]);

  const startQuiz = (pack: QuizPack, questionsOverride?: QuizQuestion[]) => {
    stopSpeech();
    focusOnUpdate.current = 'heading';
    setActivePack(pack);
    setActiveQuestions(questionsOverride ?? pack.questions);
    setCurrentIndex(0);
    setSelectedChoice(null);
    setScore(0);
    setMissedQuestions([]);
    setIsFinished(false);
  };

  const handleChooseAnother = () => {
    stopSpeech();
    setActivePack(null);
    setActiveQuestions([]);
    setCurrentIndex(0);
    setSelectedChoice(null);
    setScore(0);
    setMissedQuestions([]);
    setIsFinished(false);
  };

  const currentQuestion = activeQuestions[currentIndex];

  const handleReadQuestion = () => {
    if (!speechSupported || !currentQuestion) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(currentQuestion.prompt);
    utterance.rate = 0.95;
    window.speechSynthesis.speak(utterance);
  };

  const handleSelectChoice = (choiceIndex: number) => {
    if (selectedChoice !== null || !currentQuestion) return;
    stopSpeech();
    focusOnUpdate.current = 'feedback';
    setSelectedChoice(choiceIndex);

    if (choiceIndex === currentQuestion.correctIndex) {
      setScore((prev) => prev + 1);
    } else {
      setMissedQuestions((prev) => [...prev, currentQuestion]);
    }
  };

  const handleNextQuestion = () => {
    stopSpeech();
    if (!activePack) return;
    focusOnUpdate.current = 'heading';

    const nextIndex = currentIndex + 1;
    if (nextIndex < activeQuestions.length) {
      setCurrentIndex(nextIndex);
      setSelectedChoice(null);
      return;
    }

    const total = activeQuestions.length;
    const percentage = total > 0 ? Math.round((score / total) * 100) : 0;
    const progressId = `quiz-${activePack.id}`;
    if (percentage >= 60 && !isCompleted(progressId)) {
      markComplete(progressId);
    }
    setIsFinished(true);
  };

  // =========================================================================
  // VIEW 1: Quiz Pack Selector Grid
  // =========================================================================
  if (!activePack) {
    return (
      <div className="space-y-6">
        {/* Grade filters */}
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter quizzes by grade range"
        >
          <button
            type="button"
            onClick={() => setSelectedPhase('all')}
            aria-pressed={selectedPhase === 'all'}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
              selectedPhase === 'all'
                ? 'bg-rose-800 text-white shadow-sm'
                : 'bg-white text-slate-700 border border-slate-200 hover:bg-amber-50 hover:border-amber-300'
            }`}
          >
            All grades ({QUIZ_PACKS.length})
          </button>

          {PHASES.map((phase) => {
            const isActive = selectedPhase === phase.id;
            return (
              <button
                key={phase.id}
                type="button"
                onClick={() => setSelectedPhase(phase.id)}
                aria-pressed={isActive}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'bg-white text-slate-700 border border-slate-200 hover:bg-amber-50 hover:border-amber-300'
                }`}
              >
                {phase.gradeRange}
              </button>
            );
          })}
        </div>

        {/* Quiz Pack Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPacks.map((pack) => {
            const phaseInfo = PHASE_MAP[pack.phase];
            const completed = isCompleted(`quiz-${pack.id}`);

            return (
              <div
                key={pack.id}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#2A9D8F]/50 hover:shadow-md"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${phaseInfo.badgeClass}`}
                    >
                      {phaseInfo.gradeRange}
                    </span>
                    {completed && (
                      <span
                        className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800"
                        title="Quiz completed"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Done
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 text-lg font-bold text-slate-900 group-hover:text-rose-800 transition-colors">
                    {pack.title}
                  </h3>

                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                    {pack.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                    <span className="rounded-md bg-slate-100 px-2 py-1 text-slate-700">
                      {pack.category}
                    </span>
                    <span>{pack.questions.length} questions</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      if (onSelectQuiz && pack.id !== focusedPack?.id) onSelectQuiz(pack.id, selectedPhase);
                      else startQuiz(pack);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-teal-800 px-3.5 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-teal-900 focus:outline-none focus:ring-2 focus:ring-[#2A9D8F] focus:ring-offset-2 cursor-pointer"
                  >
                    {completed ? 'Play Again' : 'Start Quiz'}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // =========================================================================
  // VIEW 2: Final Score Card
  // =========================================================================
  if (isFinished) {
    const total = activeQuestions.length;
    const percentage = total > 0 ? Math.round((score / total) * 100) : 0;
    const starCount = percentage >= 85 ? 3 : percentage >= 60 ? 2 : 1;

    const encouragingMessage =
      percentage === 100
        ? 'Perfect score! You are a superstar learner!'
        : percentage >= 85
          ? 'Amazing work! You really know your stuff!'
          : percentage >= 60
            ? 'Great job! You passed and learned a lot today!'
            : 'Nice try! Every question helps your brain grow stronger!';

    const phaseInfo = PHASE_MAP[activePack.phase];

    return (
      <div className="mx-auto max-w-2xl rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-100 text-amber-600">
          <Award className="h-9 w-9" />
        </div>

        <div className="mt-3">
          <span
            className={`inline-flex items-center rounded-full border px-3 py-0.5 text-xs font-semibold ${phaseInfo.badgeClass}`}
          >
            {phaseInfo.gradeRange} • {activePack.title}
          </span>
        </div>

        <h2 ref={heading} tabIndex={-1} className="mt-4 scroll-mt-24 text-2xl sm:text-3xl font-bold text-slate-900">
          Quiz Complete!
        </h2>

        {/* Star Rating */}
        <div
          className="mt-4 flex items-center justify-center gap-2"
          aria-label={`${starCount} out of 3 stars`}
        >
          {[1, 2, 3].map((num) => (
            <Star
              key={num}
              className={`h-9 w-9 transition-transform ${
                num <= starCount
                  ? 'fill-amber-400 text-amber-500 scale-105'
                  : 'fill-slate-100 text-slate-300'
              }`}
            />
          ))}
        </div>

        {/* Score Readout */}
        <div className="mt-5 inline-flex flex-col items-center rounded-2xl bg-[#FDFBF7] border border-amber-200/80 px-8 py-4">
          <span className="text-4xl font-extrabold text-rose-800">
            {percentage}%
          </span>
          <span className="mt-1 text-sm font-semibold text-slate-600">
            {score} out of {total} correct
          </span>
        </div>

        <p className="mt-4 text-base font-medium text-slate-700">
          {encouragingMessage}
        </p>

        {percentage >= 60 && isCompleted(`quiz-${activePack.id}`) && (
          <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-semibold text-emerald-800">
            <CheckCircle2 className="h-4 w-4" />
            Saved in learner progress
          </div>
        )}

        {/* Action Buttons */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          {missedQuestions.length > 0 && (
            <button
              type="button"
              onClick={() => startQuiz(activePack, missedQuestions)}
              className="inline-flex items-center gap-2 rounded-xl bg-rose-800 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-rose-900 focus:outline-none focus:ring-2 focus:ring-[#E85D4A] focus:ring-offset-2 cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              Retry Missed Questions ({missedQuestions.length})
            </button>
          )}

          <button
            type="button"
            onClick={() => startQuiz(activePack)}
            className="inline-flex items-center gap-2 rounded-xl bg-teal-800 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-teal-900 focus:outline-none focus:ring-2 focus:ring-[#2A9D8F] focus:ring-offset-2 cursor-pointer"
          >
            <Sparkles className="h-4 w-4" />
            Play Again
          </button>

          <button
            type="button"
            onClick={handleChooseAnother}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            Choose Another Quiz
          </button>
        </div>
      </div>
    );
  }

  // =========================================================================
  // VIEW 3: Interactive Quiz Runner
  // =========================================================================
  if (!currentQuestion) return null;

  const phaseInfo = PHASE_MAP[activePack.phase];
  const progressPercent = Math.round(
    ((currentIndex + (selectedChoice !== null ? 1 : 0)) / activeQuestions.length) *
      100,
  );
  const isLastQuestion = currentIndex === activeQuestions.length - 1;
  const isCorrectSelection =
    selectedChoice !== null && selectedChoice === currentQuestion.correctIndex;

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      {/* Top Runner Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={handleChooseAnother}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          All Quizzes
        </button>

        <div className="flex items-center gap-2">
          <span
            className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${phaseInfo.badgeClass}`}
          >
            {phaseInfo.gradeRange}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 border border-teal-200 px-3.5 py-1 text-xs font-bold text-teal-900">
            Score: {score} / {activeQuestions.length}
          </span>
        </div>
      </div>

      {/* Main Question Card */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wide text-slate-500">
            <span>{activePack.title}</span>
            <span>
              Question {currentIndex + 1} of {activeQuestions.length}
            </span>
          </div>
          <div
            className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100"
            role="progressbar"
            aria-label="Quiz progress"
            aria-valuetext={`Question ${currentIndex + 1} of ${activeQuestions.length}`}
            aria-valuenow={currentIndex + 1}
            aria-valuemin={1}
            aria-valuemax={activeQuestions.length}
          >
            <div
              className="h-full rounded-full bg-[#2A9D8F] transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Question Prompt + Read Aloud */}
        <div className="mt-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <h2 ref={heading} tabIndex={-1} className="scroll-mt-24 text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
            {currentQuestion.prompt}
          </h2>

          {speechSupported && (
            <button
              type="button"
              onClick={handleReadQuestion}
              className="shrink-0 inline-flex items-center gap-1.5 self-start rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2 text-xs font-bold text-amber-900 transition-colors hover:bg-amber-100 focus:outline-none focus:ring-2 focus:ring-amber-400 cursor-pointer"
              aria-label="Read question aloud"
            >
              <Volume2 className="h-4 w-4 text-[#E85D4A]" />
              Read Question
            </button>
          )}
        </div>

        {/* 4 Answer Choices */}
        <div className="mt-6 grid gap-3">
          {currentQuestion.choices.map((choice, idx) => {
            const isSelected = selectedChoice === idx;
            const isCorrect = idx === currentQuestion.correctIndex;
            const hasAnswered = selectedChoice !== null;

            let cardStyle =
              'border-slate-200 bg-white text-slate-800 hover:border-[#2A9D8F] hover:bg-teal-50/40';
            let badgeStyle = 'bg-slate-100 text-slate-700';

            if (hasAnswered) {
              if (isCorrect) {
                cardStyle =
                  'border-emerald-500 bg-emerald-50 text-emerald-950 ring-1 ring-emerald-500';
                badgeStyle = 'bg-emerald-800 text-white';
              } else if (isSelected) {
                cardStyle =
                  'border-rose-500 bg-rose-50 text-rose-950 ring-1 ring-rose-500';
                badgeStyle = 'bg-rose-800 text-white';
              } else {
                cardStyle = 'border-slate-200 bg-slate-50/70 text-slate-400 opacity-75';
                badgeStyle = 'bg-slate-200 text-slate-500';
              }
            }

            return (
              <button
                key={`${currentIndex}-${idx}`}
                type="button"
                disabled={hasAnswered}
                onClick={() => handleSelectChoice(idx)}
                className={`flex w-full items-center justify-between gap-3 rounded-2xl border-2 p-4 text-left font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-[#2A9D8F] ${
                  hasAnswered ? 'cursor-default' : 'cursor-pointer'
                } ${cardStyle}`}
              >
                <div className="flex items-center gap-3.5">
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sm font-bold ${badgeStyle}`}
                  >
                    {CHOICE_LETTERS[idx]}
                  </span>
                  <span className="text-base">{choice}</span>
                </div>

                {hasAnswered && isCorrect && (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                )}
                {hasAnswered && isSelected && !isCorrect && (
                  <XCircle className="h-5 w-5 shrink-0 text-rose-600" />
                )}
              </button>
            );
          })}
        </div>

        {/* Immediate Explanation + Next Question Button */}
        {selectedChoice !== null && (
          <div
            ref={feedback}
            tabIndex={-1}
            className={`mt-6 scroll-mt-24 rounded-2xl border p-4 sm:p-5 ${
              isCorrectSelection
                ? 'border-emerald-200 bg-emerald-50/80 text-emerald-950'
                : 'border-rose-200 bg-rose-50/80 text-rose-950'
            }`}
            role="group"
            aria-labelledby={feedbackId}
            aria-describedby={`${feedbackId}-explanation`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div id={feedbackId} className="flex items-center gap-2 font-bold text-sm">
                  {isCorrectSelection ? (
                    <>
                      <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                      <span>Correct!</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="h-5 w-5 text-rose-600" />
                      <span>
                        Not quite — the right answer is{' '}
                        {CHOICE_LETTERS[currentQuestion.correctIndex]}:{' '}
                        {currentQuestion.choices[currentQuestion.correctIndex]}
                      </span>
                    </>
                  )}
                </div>
                <p id={`${feedbackId}-explanation`} className="text-sm leading-relaxed opacity-90">
                  {currentQuestion.explanation}
                </p>
              </div>

              <button
                type="button"
                onClick={handleNextQuestion}
                className="shrink-0 inline-flex items-center justify-center gap-2 rounded-xl bg-rose-800 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-rose-900 focus:outline-none focus:ring-2 focus:ring-[#E85D4A] focus:ring-offset-2 cursor-pointer"
              >
                {isLastQuestion ? 'See Results' : 'Next Question'}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
