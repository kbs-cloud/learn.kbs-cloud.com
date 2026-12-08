import { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Coins,
  Grid3X3,
  Hash,
  Route,
  Printer,
  RefreshCw,
  PenTool,
  Calculator,
  Scissors,
  Shapes,
} from 'lucide-react';
import { CountingCoinsWorksheet } from '../components/worksheets/CountingCoinsWorksheet';
import { KidsSudokuWorksheet } from '../components/worksheets/KidsSudokuWorksheet';
import { MazeWorksheet } from '../components/worksheets/MazeWorksheet';
import { NumberTracingWorksheet } from '../components/worksheets/NumberTracingWorksheet';
import { PrintableSheetHeader } from '../components/worksheets/PrintableSheetHeader';
import { usePageTitle } from '../hooks/usePageTitle';
import { useProgress } from '../hooks/useProgress';
import { TellingTimeWorksheet } from '../components/worksheets/TellingTimeWorksheet';
import type { PhaseId } from '../types/curriculum';
import { MathWorkedExamples } from '../components/worksheets/MathWorkedExamples';
import { RelatedActivities } from '../components/RelatedActivities';
import { PHASES, PHASE_MAP } from '../data/phases';
import { FLASHCARD_DECKS } from '../data/flashcards';
import { worksheetTopicHref, worksheetTopics } from '../data/worksheetTopics';
import { generateMathProblems, mathPracticeTopics, mathWorksheetActivityId, type MathProblem } from '../utils/mathGenerator';

type WorksheetTab = 'handwriting' | 'math' | 'flashcards' | 'shapes';
type HandwritingMode = 'single' | 'all-az' | 'vowels' | 'custom';
type CardGridLayout = '3x3' | '2x4';

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const VOWELS = ['A', 'E', 'I', 'O', 'U'];

const topicWorksheets = {
  'telling-time': { Icon: Clock, Worksheet: TellingTimeWorksheet },
  'counting-coins': { Icon: Coins, Worksheet: CountingCoinsWorksheet },
  'number-tracing': { Icon: Hash, Worksheet: NumberTracingWorksheet },
  'kids-sudoku': { Icon: Grid3X3, Worksheet: KidsSudokuWorksheet },
  maze: { Icon: Route, Worksheet: MazeWorksheet },
};

function HandwritingLine({
  modelText,
  traceCount,
  traceOnly,
}: {
  modelText: string;
  traceCount: number;
  traceOnly?: boolean;
}) {
  const textSize = modelText.length > 16 ? 'text-2xl' : 'text-2xl sm:text-4xl print:text-4xl';
  return (
    <div className="my-3 overflow-x-auto print:overflow-visible">
      <div className="relative h-16 w-max min-w-full select-none">
        <div className="absolute inset-x-0 top-1 border-t-2 border-slate-700" />
        <div className="absolute inset-x-0 top-1/2 -translate-y-px border-t border-dashed border-sky-500" />
        <div className="absolute inset-x-0 bottom-1 border-b-2 border-slate-700" />
        <div className={`relative flex h-full items-center gap-3 whitespace-nowrap px-2 font-sans font-semibold tracking-wider sm:gap-6 sm:px-3 print:gap-6 print:px-3 ${textSize}`}>
          {!traceOnly && modelText && <span className="text-slate-800">{modelText}</span>}
          {Array.from({ length: traceCount }).map((_, idx) => (
            <span key={idx} className="text-slate-300">
              {modelText}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function VisualCountIcon({
  icon,
}: {
  icon: 'star' | 'apple' | 'circle';
}) {
  if (icon === 'star') {
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-6 w-6 text-amber-500"
        fill="currentColor"
        stroke="#334155"
        strokeWidth="1.5"
        aria-hidden="true"
      >
        <path d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.3l-5.8 3.1 1.1-6.5L2.6 9.3l6.5-.9L12 2.5z" />
      </svg>
    );
  }
  if (icon === 'apple') {
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-6 w-6 text-rose-500"
        fill="currentColor"
        stroke="#334155"
        strokeWidth="1.5"
        aria-hidden="true"
      >
        <path d="M12 6c-1.5-2-4.5-2-6 0-2 2.5-1.5 7.5 1 11 1.2 1.7 2.5 3 4 3 .6 0 1-.3 1-.3s.4.3 1 .3c1.5 0 2.8-1.3 4-3 2.5-3.5 3-8.5 1-11-1.5-2-4.5-2-6 0z" />
        <path d="M12 6c0-2 1.5-3.5 3.5-3.5" fill="none" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-6 w-6 text-sky-400"
      fill="currentColor"
      stroke="#334155"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="8.5" />
    </svg>
  );
}

function LineArtShape({
  shape,
  size = 44,
}: {
  shape: 'circle' | 'square' | 'triangle' | 'star' | 'heart' | 'hexagon';
  size?: number;
}) {
  const commonProps = {
    width: size,
    height: size,
    viewBox: '0 0 48 48',
    fill: 'none',
    stroke: '#0f172a',
    strokeWidth: 2.5,
    strokeLinejoin: 'round' as const,
    strokeLinecap: 'round' as const,
  };

  switch (shape) {
    case 'circle':
      return (
        <svg {...commonProps} aria-label="Circle">
          <circle cx="24" cy="24" r="18" />
        </svg>
      );
    case 'square':
      return (
        <svg {...commonProps} aria-label="Square">
          <rect x="8" y="8" width="32" height="32" rx="2" />
        </svg>
      );
    case 'triangle':
      return (
        <svg {...commonProps} aria-label="Triangle">
          <polygon points="24,6 42,40 6,40" />
        </svg>
      );
    case 'star':
      return (
        <svg {...commonProps} aria-label="Star">
          <polygon points="24,5 29.5,17.5 43,19 33,28.5 35.5,42 24,35.5 12.5,42 15,28.5 5,19 18.5,17.5" />
        </svg>
      );
    case 'heart':
      return (
        <svg {...commonProps} aria-label="Heart">
          <path d="M24 41s-15-9.2-15-20a8.5 8.5 0 0 1 15-5.4A8.5 8.5 0 0 1 39 21c0 10.8-15 20-15 20z" />
        </svg>
      );
    case 'hexagon':
      return (
        <svg {...commonProps} aria-label="Hexagon">
          <polygon points="24,5 40,14 40,34 24,43 8,34 8,14" />
        </svg>
      );
  }
}

export function WorksheetsPage() {
  const [params] = useSearchParams();
  const tab = params.get('tab');
  const selectedPhase = PHASES.find((entry) => String(entry.id) === params.get('phase'))?.id;
  const phase = selectedPhase ?? 1;
  const topic = worksheetTopics.find(entry => entry.tab === tab);
  if (topic) {
    const { Worksheet } = topicWorksheets[topic.tab];
    return (
      <div className="mx-auto max-w-5xl space-y-4">
        <header className="no-print space-y-2">
          <Link to={selectedPhase ? `/worksheets?phase=${selectedPhase}` : '/worksheets'}
            className="inline-flex items-center gap-2 text-sm font-semibold text-teal-800 underline underline-offset-4">
            <ArrowLeft size={16} aria-hidden="true" /> All worksheet types
          </Link>
          <h1 className="font-display text-3xl font-bold text-slate-900">{topic.title}</h1>
        </header>
        <Worksheet key={`${topic.tab}:${phase}`} initialPhase={phase} />
      </div>
    );
  }
  const focused = tab === 'math' || tab === 'flashcards' || tab === 'shapes' || tab === 'handwriting';
  const defaultTab = !tab && selectedPhase ? 'math' : 'handwriting';
  const initialTab = focused ? tab : defaultTab;
  const focus = mathPracticeTopics[phase].find(({ id }) => id === params.get('focus'))?.id ?? '';
  const deck = FLASHCARD_DECKS.find(({ id }) => id === params.get('deck')) ?? FLASHCARD_DECKS[0];
  return <WorksheetsStudio key={`${initialTab}:${phase}:${deck.id}:${focus}:${focused}`} initialTab={initialTab}
    initialPhase={phase} initialDeckId={deck.id} initialMathFocus={focus} focused={focused} />;
}

function WorksheetsStudio({ initialTab, initialPhase, initialDeckId, initialMathFocus, focused }: {
  initialTab: WorksheetTab;
  initialPhase: PhaseId;
  initialDeckId: string;
  initialMathFocus: string;
  focused: boolean;
}) {
  const [activeTab, setActiveTab] = useState(initialTab);

  // Handwriting state
  const [hwMode, setHwMode] = useState<HandwritingMode>('single');
  const [selectedLetter, setSelectedLetter] = useState<string>('A');
  const [customText, setCustomText] = useState<string>('Sam');

  // Math state
  const [mathPhase, setMathPhase] = useState(initialPhase);
  const [mathFocus, setMathFocus] = useState(initialMathFocus);
  const [mathCount, setMathCount] = useState<12 | 16 | 20>(12);
  const [includeAnswerKey, setIncludeAnswerKey] = useState<boolean>(true);
  const [mathSeed, setMathSeed] = useState<number>(0);
  const availableTopics = mathPracticeTopics[mathPhase];
  const mathTopic = availableTopics.find(({ id }) => id === mathFocus);
  const mathTitle = mathTopic ? `${mathTopic.label} Practice` : 'Math Practice';
  const mathActivityId = mathWorksheetActivityId(mathPhase, mathTopic?.id);
  const { isCompleted, toggleComplete, writable } = useProgress();
  const mathCompleted = isCompleted(mathActivityId);

  const mathProblems: MathProblem[] = useMemo(() => {
    void mathSeed;
    return generateMathProblems(mathPhase, mathCount, mathFocus);
  }, [mathPhase, mathCount, mathSeed, mathFocus]);

  // Flashcards state
  const [selectedDeckId, setSelectedDeckId] = useState(initialDeckId);
  const [showCardBacks, setShowCardBacks] = useState<boolean>(true);
  const [showCardHints, setShowCardHints] = useState<boolean>(true);
  const [cardGridLayout, setCardGridLayout] = useState<CardGridLayout>('3x3');

  const activeDeck = useMemo(
    () =>
      FLASHCARD_DECKS.find((d) => d.id === selectedDeckId) ??
      FLASHCARD_DECKS[0],
    [selectedDeckId],
  );

  const handwritingRows = useMemo<Array<{ model: string; traceCount: number; traceOnly?: boolean }>>(() => {
    if (hwMode === 'single') {
      const pair = `${selectedLetter} ${selectedLetter.toLowerCase()}`;
      return [
        { model: selectedLetter, traceCount: 7 },
        { model: selectedLetter.toLowerCase(), traceCount: 7 },
        { model: pair, traceCount: 4 },
        { model: pair, traceCount: 4 },
        { model: selectedLetter, traceCount: 7 },
      ];
    }
    if (hwMode === 'vowels') {
      return VOWELS.map((v) => ({
        model: `${v} ${v.toLowerCase()}`,
        traceCount: 4,
      }));
    }
    if (hwMode === 'all-az') {
      return ALPHABET.map((letter) => ({
        model: `${letter} ${letter.toLowerCase()}`,
        traceCount: 4,
      }));
    }
    const clean = customText.trim() || 'Hello';
    return [
      { model: clean, traceCount: 0 },
      ...Array.from({ length: 3 }, () => ({ model: clean, traceCount: 1, traceOnly: true })),
      { model: '', traceCount: 0 },
    ];
  }, [hwMode, selectedLetter, customText]);

  const handlePrint = () => {
    window.print();
  };

  const tabs: {
    id: WorksheetTab;
    label: string;
    gradeRange: string;
    icon: typeof PenTool;
  }[] = [
    {
      id: 'handwriting',
      label: 'Handwriting & Tracing',
      gradeRange: 'Pre-K–K',
      icon: PenTool,
    },
    {
      id: 'math',
      label: 'Math Practice',
      gradeRange: 'Pre-K–6',
      icon: Calculator,
    },
    {
      id: 'flashcards',
      label: 'Cut-Out Flashcards',
      gradeRange: 'Pre-K–K',
      icon: Scissors,
    },
    {
      id: 'shapes',
      label: 'Shapes & Patterns',
      gradeRange: 'Pre-K–K',
      icon: Shapes,
    },
  ];
  const worksheetTitle = activeTab === 'math' ? mathTitle : tabs.find(({ id }) => id === activeTab)?.label;
  usePageTitle(activeTab === 'math' ? `${mathTitle} · ${PHASE_MAP[mathPhase].gradeRange}` : worksheetTitle);

  const matchingLeft: {
    shape: 'circle' | 'square' | 'triangle' | 'star' | 'heart' | 'hexagon';
    label: string;
  }[] = [
    { shape: 'circle', label: 'Triangle' },
    { shape: 'square', label: 'Star' },
    { shape: 'triangle', label: 'Circle' },
    { shape: 'star', label: 'Hexagon' },
    { shape: 'heart', label: 'Square' },
    { shape: 'hexagon', label: 'Heart' },
  ];

  const patternRows: {
    id: string;
    items: ('circle' | 'square' | 'triangle' | 'star' | 'heart')[];
  }[] = [
    { id: 'pat-1', items: ['circle', 'square', 'circle', 'square', 'circle'] },
    {
      id: 'pat-2',
      items: ['triangle', 'triangle', 'star', 'triangle', 'triangle'],
    },
    { id: 'pat-3', items: ['heart', 'circle', 'star', 'heart', 'circle'] },
  ];

  return (
    <div className="mx-auto max-w-5xl py-4 sm:px-6 sm:py-8 print:p-0">
      {/* Studio Header & Controls (hidden when printing) */}
      <div className="no-print mb-6">
        {focused && (
          <Link to={activeTab === 'math' ? `/worksheets?phase=${mathPhase}` : '/worksheets'}
            className="mb-2 inline-flex items-center gap-2 text-sm font-semibold text-teal-800 underline underline-offset-4">
            <ArrowLeft size={16} aria-hidden="true" /> All worksheet types
          </Link>
        )}
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
          {focused ? worksheetTitle : 'Create & Print Practice Sheets'}
        </h1>
        {!focused && <p className="mt-1 text-slate-600">Choose a worksheet type and adjust it for your learner.</p>}

        {!focused && (
          <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition ${
                    isActive
                      ? 'border-slate-900 bg-slate-900 text-white shadow-sm'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex w-full flex-wrap items-center justify-between gap-1">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    <span
                      className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {tab.gradeRange}
                    </span>
                  </div>
                  <span className="mt-2 text-sm font-semibold">{tab.label}</span>
                </button>
              );
            })}
            {worksheetTopics.map(topic => {
              const { Icon } = topicWorksheets[topic.tab];
              return (
                <Link key={topic.tab} to={worksheetTopicHref(topic.tab,
                  activeTab === 'math' && topic.phases.includes(mathPhase) ? mathPhase : undefined)}
                  className="flex min-w-0 flex-col items-start rounded-xl border border-slate-200 bg-white p-3.5 text-left text-slate-700 transition hover:border-slate-300 hover:bg-slate-50">
                  <Icon size={16} aria-hidden="true" />
                  <span className="mt-2 text-sm font-semibold">{topic.title}</span>
                </Link>
              );
            })}
          </div>
        )}

        {/* Tab-Specific Controls */}
        <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          {activeTab === 'handwriting' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-semibold text-slate-700">
                  Mode:
                </span>
                {(
                  [
                    { id: 'single', label: 'Single Letter' },
                    { id: 'all-az', label: 'All A–Z' },
                    { id: 'vowels', label: 'Vowels (A, E, I, O, U)' },
                    { id: 'custom', label: 'Custom Name / Words' },
                  ] as const
                ).map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    aria-pressed={hwMode === mode.id}
                    onClick={() => setHwMode(mode.id)}
                    className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                      hwMode === mode.id
                        ? 'bg-sky-800 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {mode.label}
                  </button>
                ))}
              </div>

              {hwMode === 'single' && (
                <div className="flex flex-wrap gap-1.5">
                  {ALPHABET.map((letter) => (
                    <button
                      key={letter}
                      type="button"
                      aria-pressed={selectedLetter === letter}
                      onClick={() => setSelectedLetter(letter)}
                      className={`h-9 w-9 rounded-lg text-sm font-bold transition ${
                        selectedLetter === letter
                          ? 'bg-slate-900 text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {letter}
                    </button>
                  ))}
                </div>
              )}

              {hwMode === 'custom' && (
                <div className="flex flex-wrap items-center gap-3">
                  <label
                    htmlFor="custom-handwriting-input"
                    className="text-sm font-medium text-slate-700"
                  >
                    Word or Name:
                  </label>
                  <input
                    id="custom-handwriting-input"
                    type="text"
                    maxLength={24}
                    value={customText}
                    onChange={(e) => setCustomText(e.target.value)}
                    placeholder="Enter a name or word..."
                    className="w-full max-w-64 rounded-lg border border-slate-300 px-3 py-1.5 text-sm focus:border-sky-500 focus:outline-none"
                  />
                </div>
              )}
            </div>
          )}

          {activeTab === 'math' && (
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex min-w-0 flex-wrap items-center gap-4">
                <div>
                  <label
                    htmlFor="math-phase-select"
                    className="mr-2 text-sm font-semibold text-slate-700"
                  >
                    Grade range
                  </label>
                  <select
                    id="math-phase-select"
                    value={mathPhase}
                    onChange={event => {
                      const phase = Number(event.target.value) as PhaseId;
                      setMathPhase(phase);
                      if (!mathPracticeTopics[phase].some(({ id }) => id === mathFocus)) setMathFocus('');
                    }}
                    className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-800"
                  >
                    {PHASES.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.gradeRange}
                      </option>
                    ))}
                  </select>
                </div>

                {availableTopics.length > 0 && (
                  <label className="flex flex-wrap items-center gap-2 text-sm font-semibold text-slate-700">
                    Skill
                    <select value={mathFocus} onChange={event => setMathFocus(event.target.value)}
                      className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-medium text-slate-800">
                      <option value="">Mixed practice</option>
                      {availableTopics.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
                    </select>
                  </label>
                )}

                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-semibold text-slate-700">
                    Problems:
                  </span>
                  {([12, 16, 20] as const).map((cnt) => (
                    <button
                      key={cnt}
                      type="button"
                      onClick={() => setMathCount(cnt)}
                      className={`rounded-lg px-3 py-1.5 text-sm font-medium ${
                        mathCount === cnt
                          ? 'bg-slate-900 text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {cnt}
                    </button>
                  ))}
                </div>

                <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-slate-700">
                  <input
                    type="checkbox"
                    checked={includeAnswerKey}
                    onChange={(e) => setIncludeAnswerKey(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-slate-900"
                  />
                  Include answer key when printing
                </label>
              </div>

              <button
                type="button"
                onClick={() => setMathSeed((s) => s + 1)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                <RefreshCw className="h-4 w-4" />
                Regenerate
              </button>
            </div>
          )}

          {activeTab === 'flashcards' && (
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-4">
                <div>
                  <label
                    htmlFor="deck-select"
                    className="mr-2 text-sm font-semibold text-slate-700"
                  >
                    Deck:
                  </label>
                  <select
                    id="deck-select"
                    value={selectedDeckId}
                    onChange={(e) => setSelectedDeckId(e.target.value)}
                    className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-800"
                  >
                    {FLASHCARD_DECKS.map((deck) => (
                      <option key={deck.id} value={deck.id}>
                        {deck.title} ({deck.cards.length} cards)
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-semibold text-slate-700">
                    Grid:
                  </span>
                  {(['3x3', '2x4'] as const).map((layout) => (
                    <button
                      key={layout}
                      type="button"
                      aria-pressed={cardGridLayout === layout}
                      onClick={() => setCardGridLayout(layout)}
                      className={`rounded-lg px-3 py-1.5 text-sm font-medium ${
                        cardGridLayout === layout
                          ? 'bg-slate-900 text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {layout.replace('x', ' × ')}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-slate-700">
                  <input
                    type="checkbox"
                    checked={showCardBacks}
                    onChange={(e) => setShowCardBacks(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300"
                  />
                  Show Backs / Answers
                </label>
                <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-slate-700">
                  <input
                    type="checkbox"
                    checked={showCardHints}
                    onChange={(e) => setShowCardHints(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300"
                  />
                  Show Hints
                </label>
              </div>
            </div>
          )}

          {activeTab === 'shapes' && <p className="text-sm text-slate-600">Match, count, and color the shapes, then finish the patterns.</p>}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              Print worksheet
            </button>
            {activeTab === 'math' && (writable ? (
              <button type="button" className="learn-primary min-h-11" aria-pressed={mathCompleted}
                onClick={() => toggleComplete(mathActivityId)}>
                <CheckCircle2 size={16} aria-hidden="true" /> {mathCompleted ? 'Completed' : 'Mark complete'}
              </button>
            ) : mathCompleted && (
              <p className="text-sm font-semibold text-teal-800">Completed</p>
            ))}
          </div>
        </div>
      </div>

      {activeTab === 'math' && (
        <>
          <Link to="/math-lessons" className="learn-primary no-print mb-4">
            <Calculator className="h-4 w-4" aria-hidden="true" /> Open Math Lessons
          </Link>
          <MathWorkedExamples phase={mathPhase} />
        </>
      )}

      {/* Printable Sheet Area */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10 print:border-0 print:p-0 print:shadow-none">
        {/* TAB 1: HANDWRITING */}
        {activeTab === 'handwriting' && (
          <div>
            <PrintableSheetHeader
              title={
                hwMode === 'single'
                  ? `Letter Tracing: ${selectedLetter} ${selectedLetter.toLowerCase()}`
                  : hwMode === 'vowels'
                    ? 'Vowel Tracing Practice (A, E, I, O, U)'
                    : hwMode === 'all-az'
                      ? 'Alphabet Tracing A–Z'
                      : 'Name & Word Tracing'
              }
              subtitle="Trace the gray letters carefully, then write your own on the line."
            />
            <div className="space-y-4">
              {handwritingRows.map((row, idx) => (
                <HandwritingLine
                  key={`${row.model}-${idx}`}
                  modelText={row.model}
                  traceCount={row.traceCount}
                  traceOnly={row.traceOnly}
                />
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: MATH PRACTICE */}
        {activeTab === 'math' && (
          <div>
            <div className={focused ? 'hidden print-only' : undefined}>
              <PrintableSheetHeader
                title={mathTitle}
                subtitle={`${PHASE_MAP[mathPhase].gradeRange} · ${mathCount} problems`}
              />
            </div>

            <div
              className={`grid gap-4 ${
                mathPhase === 1
                  ? 'grid-cols-1 sm:grid-cols-2'
                  : 'grid-cols-2 sm:grid-cols-2 md:grid-cols-2'
              }`}
            >
              {mathProblems.map((prob, index) => (
                <div
                  key={prob.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-300 p-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-xs font-bold text-slate-400">
                      #{index + 1}
                    </span>
                    <span className="flex-1 text-lg font-bold tracking-wide text-slate-900">
                      {prob.prompt}
                    </span>
                    {prob.visualCount !== undefined && (
                      <div className="h-9 w-14 rounded-lg border-2 border-slate-400" />
                    )}
                  </div>

                  {prob.visualCount !== undefined && prob.visualIcon && (
                    <div className="mt-3 flex flex-wrap items-center gap-1.5">
                      {Array.from({ length: prob.visualCount }).map((_, i) => (
                        <VisualCountIcon key={i} icon={prob.visualIcon!} />
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {includeAnswerKey && (
              <div className="hidden print-only print-page-break">
                <h3 className="mb-4 text-lg font-bold text-slate-900">
                  Answer Key — {mathTitle}
                </h3>
                <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
                  {mathProblems.map((prob, idx) => (
                    <div
                      key={`ans-${prob.id}`}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
                    >
                      <span className="font-semibold text-slate-500">
                        {idx + 1}.{' '}
                      </span>
                      <span className="font-bold text-slate-900">
                        {prob.answer}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: CUT-OUT FLASHCARDS */}
        {activeTab === 'flashcards' && (
          <div>
            <PrintableSheetHeader
              title={`Cut-Out Flashcards: ${activeDeck.title}`}
              subtitle={`${activeDeck.description} Cut along the dashed lines.`}
            />

            <div
              className={`grid gap-4 ${
                cardGridLayout === '3x3' ? 'grid-cols-3' : 'grid-cols-2'
              }`}
            >
              {activeDeck.cards.map((card, idx) => (
                <div
                  key={`${activeDeck.id}-${idx}`}
                  className="relative flex min-h-36 flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-400 p-4 text-center"
                >
                  <Scissors className="absolute right-2 top-2 h-3.5 w-3.5 text-slate-400" />
                  <div className="text-2xl font-extrabold text-slate-900">
                    {card.front}
                  </div>
                  {showCardBacks && (
                    <div className="mt-2 border-t border-slate-200 pt-2 text-sm font-semibold text-slate-700">
                      {card.back}
                    </div>
                  )}
                  {showCardHints && card.hint && (
                    <div className="mt-1 text-xs text-slate-500">
                      {card.hint}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: SHAPES & PATTERNS */}
        {activeTab === 'shapes' && (
          <div className="space-y-8">
            <PrintableSheetHeader
              title="Shapes, Patterns & Counting"
              subtitle="Match the shapes, finish each pattern, and count & color the objects."
            />

            {/* Section 1: Shape Matching */}
            <section>
              <h3 className="mb-3 text-base font-bold text-slate-900">
                1. Draw a line to match each shape to its name:
              </h3>
              <div className="grid grid-cols-2 gap-x-12 gap-y-3 rounded-xl border border-slate-300 p-4">
                {matchingLeft.map((item) => (
                  <div
                    key={item.shape}
                    className="contents"
                  >
                    <div className="flex items-center justify-between pr-4">
                      <LineArtShape shape={item.shape} size={40} />
                      <span className="h-2.5 w-2.5 rounded-full border-2 border-slate-800" />
                    </div>
                    <div className="flex items-center justify-between pl-4">
                      <span className="h-2.5 w-2.5 rounded-full border-2 border-slate-800" />
                      <span className="text-base font-bold text-slate-900">
                        {item.label}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 2: Pattern Completion */}
            <section>
              <h3 className="mb-3 text-base font-bold text-slate-900">
                2. Draw the shape that comes next in each pattern:
              </h3>
              <div className="space-y-3">
                {patternRows.map((row) => (
                  <div
                    key={row.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-300 px-4 py-3"
                  >
                    <div className="flex flex-wrap items-center gap-4">
                      {row.items.map((shape, idx) => (
                        <LineArtShape key={idx} shape={shape} size={38} />
                      ))}
                    </div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg border-2 border-dashed border-slate-500 text-xs font-semibold text-slate-400">
                      ?
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 3: Count & Color */}
            <section>
              <h3 className="mb-3 text-base font-bold text-slate-900">
                3. Count &amp; Color:
              </h3>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-300 p-4">
                  <p className="mb-3 text-sm font-semibold text-slate-800">
                    Color 4 stars, then count how many are left: ___
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {Array.from({ length: 7 }).map((_, i) => (
                      <LineArtShape key={i} shape="star" size={34} />
                    ))}
                  </div>
                </div>
                <div className="rounded-xl border border-slate-300 p-4">
                  <p className="mb-3 text-sm font-semibold text-slate-800">
                    Count all the triangles and write the number: ___
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {Array.from({ length: 6 }).map((_, i) => (
                      <LineArtShape key={i} shape="triangle" size={34} />
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}
      </div>
      {activeTab === 'math' && (
        <div className="no-print mt-6">
          <RelatedActivities phase={mathPhase} activityId={`worksheet-math-${mathPhase}`} />
        </div>
      )}
    </div>
  );
}

export default WorksheetsPage;
