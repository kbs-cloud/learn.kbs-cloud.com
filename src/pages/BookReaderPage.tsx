import { useEffect, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { flushSync } from 'react-dom';
import { Link, useLocation, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Heart,
  Printer,
  Scissors,
  Type,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { BookIllustration } from '../components/BookIllustration';
import { RelatedActivities } from '../components/RelatedActivities';
import { BOOKS } from '../data/books';
import { MINI_PATHWAYS } from '../data/miniPathways';
import { PHASE_MAP } from '../data/phases';
import { useProgress } from '../hooks/useProgress';
import { usePageTitle } from '../hooks/usePageTitle';
import type { Book } from '../types/curriculum';
import { activityReturn } from '../utils/activityReturn';
import {
  buildBookLogicalPages,
  buildSaddleStitchSheets,
  type BookletLogicalPage,
} from '../utils/bookletImposition';

const readerSettingsKey = 'kbs-learn-reader-settings';

function readReaderSettings() {
  const defaults = { largeText: false, dyslexiaMode: false };
  try {
    const saved = JSON.parse(localStorage.getItem(readerSettingsKey) ?? 'null');
    return { largeText: saved?.largeText === true, dyslexiaMode: saved?.dyslexiaMode === true };
  } catch {
    return defaults;
  }
}

function renderHighlightedText(text: string, highlightWords?: string[]) {
  if (!highlightWords || highlightWords.length === 0) return text;
  const escaped = highlightWords.map((w) =>
    w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
  );
  const regex = new RegExp(`\\b(${escaped.join('|')})\\b`, 'gi');
  const parts = text.split(regex);
  return parts.map((part, idx) => {
    const isMatch = highlightWords.some(
      (w) => w.toLowerCase() === part.toLowerCase(),
    );
    return isMatch ? (
      <mark
        key={idx}
        className="rounded bg-amber-200/70 px-1 py-0.5 font-semibold text-slate-900"
      >
        {part}
      </mark>
    ) : (
      <span key={idx}>{part}</span>
    );
  });
}

function BookletLogicalPageView({
  item,
  compact,
}: {
  item: BookletLogicalPage;
  compact: boolean;
}) {
  const { book } = item;
  const pInfo = PHASE_MAP[book.phase];

  if (item.kind === 'cover') {
    return (
      <div className="flex h-full flex-col justify-between rounded-xl border-2 border-slate-800 bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-1 text-[11px] font-bold uppercase tracking-wider text-slate-600">
          <span>KBS Learn • {pInfo.gradeRange}</span>
          <span>{book.readingLevel} • {book.ageRange}</span>
        </div>

        <div className="my-3 text-center space-y-2">
          <h2 className="font-display text-2xl font-bold text-slate-900 leading-tight">
            {book.title}
          </h2>
          <p className="text-sm text-slate-600">{book.subtitle}</p>
        </div>

        <div className="mx-auto w-full max-w-[260px] aspect-[400/260]">
          <BookIllustration
            illustrationKey={book.coverIllustrationKey}
            className="h-full w-full"
          />
        </div>

        <div className="mt-4 border-t border-slate-300 pt-3 text-xs text-slate-700">
          <div>This book belongs to: __________________________________</div>
        </div>
      </div>
    );
  }

  if (item.kind === 'story') {
    return (
      <div className="flex h-full flex-col justify-between rounded-xl border border-slate-300 bg-white p-5">
        <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-slate-400">
          <span>{book.title}</span>
          <span>{book.category}</span>
        </div>

        <div
          className={`mx-auto w-full ${compact ? 'max-w-[240px]' : 'max-w-[340px]'} aspect-[400/260] my-2`}
        >
          <BookIllustration
            illustrationKey={item.page.illustrationKey}
            className="h-full w-full"
          />
        </div>

        <div className="space-y-1.5">
          <p
            className={`font-display text-slate-900 leading-relaxed ${
              compact ? 'text-sm' : 'text-lg'
            }`}
          >
            {item.page.text}
          </p>
          {item.page.caption && (
            <p className="text-xs italic text-slate-500">{item.page.caption}</p>
          )}
        </div>

        <div className="mt-2 text-right text-xs font-bold text-slate-500">
          Page {item.page.pageNumber}
        </div>
      </div>
    );
  }

  if (item.kind === 'vocab') {
    return (
      <div className="flex h-full flex-col justify-between rounded-xl border border-slate-300 bg-white p-5">
        <div className="space-y-3">
          <h3 className="font-display text-base font-bold text-slate-900 border-b border-slate-200 pb-1">
            Words to Know
          </h3>
          <ul className="space-y-1.5 text-xs text-slate-800">
            {book.vocabulary.map((v) => (
              <li key={v.word}>
                <strong className="font-display">{v.word}:</strong>{' '}
                {v.definition}
              </li>
            ))}
          </ul>

          <h3 className="font-display text-base font-bold text-slate-900 border-b border-slate-200 pb-1 pt-2">
            Talk About the Story
          </h3>
          <ol className="list-decimal pl-4 space-y-1 text-xs text-slate-800">
            {book.comprehensionQuestions.map((q, i) => (
              <li key={i}>{q}</li>
            ))}
          </ol>
        </div>

        <div className="text-right text-xs font-bold text-slate-500">
          Activity Page
        </div>
      </div>
    );
  }

  if (item.kind === 'activity') {
    return (
      <div className="flex h-full flex-col justify-between rounded-xl border border-slate-300 bg-white p-5">
        <div className="space-y-2">
          <h3 className="font-display text-base font-bold text-slate-900">
            Draw Your Favorite Part!
          </h3>
          <p className="text-xs text-slate-600">
            Sketch a scene from &ldquo;{book.title}&rdquo; below and write one
            sentence about it.
          </p>
        </div>

        <div className="my-3 flex-1 min-h-[160px] rounded-xl border-2 border-dashed border-slate-300" />

        <div className="space-y-2 text-xs text-slate-400">
          <div className="border-b border-slate-300 pb-3" />
          <div className="border-b border-slate-300 pb-3" />
        </div>
      </div>
    );
  }

  // Back Cover
  return (
    <div className="flex h-full flex-col justify-between rounded-xl border-2 border-slate-800 bg-white p-5 text-center">
      <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
        KBS Learn Free Printable Library
      </div>

      <div className="space-y-3 my-auto">
        <div className="font-display text-lg font-bold text-slate-900">
          Great Job Reading!
        </div>
        <p className="text-xs text-slate-600 max-w-xs mx-auto">
          Color a star each time you read this book:
        </p>
        <div className="flex justify-center gap-3 text-2xl text-slate-400">
          <span>☆</span>
          <span>☆</span>
          <span>☆</span>
          <span>☆</span>
          <span>☆</span>
        </div>
      </div>

      <div className="border-t border-slate-200 pt-3 text-[11px] text-slate-500">
        <div>learn.kbs-cloud.com</div>
        <div>Free educational books, worksheets &amp; puzzles</div>
      </div>
    </div>
  );
}

export function BookReaderPage() {
  const { slug } = useParams<{ slug: string }>();
  const book = BOOKS.find(entry => entry.slug === slug);
  usePageTitle(book?.title ?? 'Book unavailable');

  if (!book) {
    return (
      <section className="learn-card max-w-xl space-y-3">
        <h1 className="font-display text-3xl font-bold">Book unavailable</h1>
        <p className="text-slate-700">This link may be outdated. Find a book in the library.</p>
        <Link to="/books" className="learn-primary">
          <BookOpen size={16} aria-hidden="true" /> Browse books
        </Link>
      </section>
    );
  }

  return <BookReader book={book} />;
}

function BookReader({ book }: { book: Book }) {
  const { state } = useLocation();
  const librarySearch = typeof state?.bookLibrarySearch === 'string' ? state.bookLibrarySearch : '';
  const pathway = MINI_PATHWAYS.find((entry) =>
    entry.id === state?.miniPathwayId && entry.steps.some((step) => step.kind === 'book' && step.book.id === book.id),
  );

  // Page index: 0..book.pages.length-1 are story pages; book.pages.length is the end screen
  const [pageIndex, setPageIndex] = useState(0);
  const [readerSettings, setReaderSettings] = useState(readReaderSettings);
  const { largeText, dyslexiaMode } = readerSettings;
  const reviewTextClass = `${largeText ? 'text-lg' : 'text-sm'} ${dyslexiaMode ? 'dyslexia-friendly' : ''}`;
  const [speaking, setSpeaking] = useState(false);
  const narration = useRef<SpeechSynthesisUtterance | null>(null);
  const pageHeading = useRef<HTMLHeadingElement>(null);
  const showNewPage = useRef(false);

  // Print options
  const [printMode, setPrintMode] = useState<'booklet' | 'portrait' | 'guide'>(
    'booklet',
  );
  const [showPrintPanel, setShowPrintPanel] = useState(false);

  const { learner, writable, isCompleted, toggleComplete, isFavorite, toggleFavorite } =
    useProgress();
  const hasActivityReturn = !!activityReturn(state, learner);

  const speechSupported =
    typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;

  useEffect(() => {
    setPageIndex(0);
    setSpeaking(false);
    return () => {
      narration.current = null;
      if (speechSupported) window.speechSynthesis.cancel();
    };
  }, [book.id, speechSupported]);

  useLayoutEffect(() => {
    if (!showNewPage.current) return;
    showNewPage.current = false;
    pageHeading.current?.focus({ preventScroll: true });
    pageHeading.current?.scrollIntoView({ block: 'start' });
  }, [pageIndex]);

  const logicalPages = useMemo(() => buildBookLogicalPages(book), [book]);
  const bookletSheets = useMemo(
    () => buildSaddleStitchSheets(logicalPages),
    [logicalPages],
  );

  const isEndScreen = pageIndex >= book.pages.length;
  const currentPage = !isEndScreen ? book.pages[pageIndex] : null;
  const pInfo = PHASE_MAP[book.phase];

  function stopReading() {
    if (!narration.current) return;
    narration.current = null;
    window.speechSynthesis.cancel();
    setSpeaking(false);
  }

  function goToPage(index: number) {
    const next = Math.max(0, Math.min(index, book.pages.length));
    if (next === pageIndex) return;
    stopReading();
    showNewPage.current = true;
    setPageIndex(next);
  }

  function handlePageKeyDown(event: KeyboardEvent<HTMLHeadingElement>) {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key === 'ArrowLeft' && pageIndex > 0) {
      event.preventDefault();
      goToPage(pageIndex - 1);
    } else if (event.key === 'ArrowRight' && pageIndex < book.pages.length) {
      event.preventDefault();
      goToPage(pageIndex + 1);
    }
  }

  function handleSpeak(text: string) {
    if (!speechSupported) return;
    if (narration.current) {
      stopReading();
      return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.92;
    function finishReading() {
      if (narration.current !== utterance) return;
      narration.current = null;
      setSpeaking(false);
    }
    utterance.onend = finishReading;
    utterance.onerror = finishReading;
    narration.current = utterance;
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  }

  function triggerPrint(targetMode: 'booklet' | 'portrait' | 'guide') {
    flushSync(() => setPrintMode(targetMode));
    window.print();
  }

  function toggleReaderSetting(setting: keyof typeof readerSettings) {
    const next = { ...readerSettings, [setting]: !readerSettings[setting] };
    setReaderSettings(next);
    try {
      localStorage.setItem(readerSettingsKey, JSON.stringify(next));
    } catch {
      // Keep the setting for the current reader when storage is unavailable.
    }
  }

  return (
    <div className="space-y-6">
      {/* Top Action Bar (Hidden in Print) */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        {!hasActivityReturn && (
          <Link
            to={pathway ? `/pathways/${pathway.id}` : { pathname: '/books', search: librarySearch }}
            state={state?.bookLibrarySlug === book.slug ? { focusBook: book.slug } : undefined}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-slate-900"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to {pathway?.title ?? 'Books'}
          </Link>
        )}

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={!writable}
            onClick={() => toggleFavorite(book.id)}
            aria-pressed={isFavorite(book.id)}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold ${
              isFavorite(book.id)
                ? 'border-rose-300 bg-rose-50 text-rose-700'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Heart
              className={`h-3.5 w-3.5 ${isFavorite(book.id) ? 'fill-rose-500 text-rose-500' : ''}`}
            />
            Favorite
          </button>

          <button
            type="button"
            aria-pressed={dyslexiaMode}
            onClick={() => toggleReaderSetting('dyslexiaMode')}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold ${
              dyslexiaMode
                ? 'border-slate-900 bg-slate-900 text-white'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Type className="h-3.5 w-3.5" />
            Dyslexia-Friendly
          </button>

          <button
            type="button"
            aria-pressed={largeText}
            onClick={() => toggleReaderSetting('largeText')}
            className={`rounded-xl border px-3 py-1.5 text-xs font-semibold ${largeText
              ? 'border-slate-900 bg-slate-900 text-white'
              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'}`}
          >
            Larger text
          </button>

          <button
            type="button"
            aria-expanded={showPrintPanel}
            aria-controls={showPrintPanel ? 'book-print-options' : undefined}
            onClick={() => setShowPrintPanel((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-rose-800 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-rose-900"
          >
            <Printer className="h-3.5 w-3.5" />
            Print book
          </button>
        </div>
      </div>

      {/* Print & Booklet Assembly Panel (Hidden in Print) */}
      {showPrintPanel && (
        <section id="book-print-options" aria-labelledby="book-print-heading"
          className="no-print rounded-2xl border border-amber-300 bg-amber-50/80 p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <h2 id="book-print-heading" className="font-display text-lg font-bold text-slate-900 flex items-center gap-2">
                <Scissors className="h-5 w-5 text-[#E85D4A]" />
                Print &amp; Assemble &ldquo;{book.title}&rdquo;
              </h2>
              <p className="text-xs text-slate-700 mt-0.5">
                {logicalPages.length} total booklet pages ({bookletSheets.length}{' '}
                double-sided landscape sheets).
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => triggerPrint('booklet')}
                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
              >
                <Printer className="h-4 w-4" />
                Print foldable booklet (double-sided)
              </button>
              <button
                type="button"
                onClick={() => triggerPrint('portrait')}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
              >
                Print full-size pages (single-sided)
              </button>
              <button
                type="button"
                onClick={() => triggerPrint('guide')}
                className="inline-flex items-center gap-1.5 rounded-xl border border-amber-400 bg-white px-3.5 py-2 text-xs font-semibold text-amber-950 hover:bg-amber-100"
              >
                Print assembly guide only
              </button>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-4 text-xs text-slate-800">
            <div className="rounded-xl bg-white p-3 border border-amber-200">
              <strong className="block font-display text-slate-900 mb-1">
                Step 1: Printer Settings
              </strong>
              Choose <strong>Layout: Landscape</strong>,{' '}
              <strong>Two-Sided: Flip on Short Edge</strong>, and{' '}
              <strong>Scale: 100%</strong>. (If your printer has no duplex,
              choose <em>Print full-size pages</em>.)
            </div>
            <div className="rounded-xl bg-white p-3 border border-amber-200">
              <strong className="block font-display text-slate-900 mb-1">
                Step 2: Stack Sheets
              </strong>
              Keep the printed sheets in the exact order they came out, with the
              Front Cover facing outward on the bottom/back of the stack.
            </div>
            <div className="rounded-xl bg-white p-3 border border-amber-200">
              <strong className="block font-display text-slate-900 mb-1">
                Step 3: Fold in Half
              </strong>
              Fold the entire stack neatly in half along the dashed center
              fold line so the Front Cover is on top.
            </div>
            <div className="rounded-xl bg-white p-3 border border-amber-200">
              <strong className="block font-display text-slate-900 mb-1">
                Step 4: Staple or Tie
              </strong>
              Staple twice along the center spine markers—or punch 2 holes
              through the fold and tie with yarn!
            </div>
          </div>
        </section>
      )}

      {/* Interactive On-Screen Reader (Hidden in Print) */}
      <div className="no-print rounded-3xl border border-amber-200/80 bg-white p-5 sm:p-8 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4 mb-6">
          <div>
            <div className="flex items-center gap-2">
              <span
                className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${pInfo.badgeClass}`}
              >
                {pInfo.gradeRange} • {book.readingLevel}
              </span>
              <span className="text-xs font-semibold text-slate-500">
                {book.category} • {book.ageRange}
              </span>
            </div>
            <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-900">
              {book.title}
            </h1>
          </div>

          <button type="button" onClick={() => goToPage(isEndScreen ? 0 : book.pages.length)}
            className="learn-primary min-h-11">
            {isEndScreen ? 'Return to first page' : 'Vocabulary & Review'}
          </button>
        </div>

        {!isEndScreen && currentPage ? (
          <div>
            <h2 ref={pageHeading} tabIndex={0} onKeyDown={handlePageKeyDown}
              aria-keyshortcuts={pageIndex === 0 ? 'ArrowRight' : 'ArrowLeft ArrowRight'}
              title="Use the Left and Right Arrow keys to turn pages"
              className="mb-3 scroll-mt-24 text-sm font-bold text-slate-600">
              Page {pageIndex + 1} of {book.pages.length}
            </h2>
            <div className="grid gap-8 md:grid-cols-2 items-center">
              <div className="aspect-[400/260] w-full rounded-2xl border border-slate-100 bg-amber-50/40 p-4">
                <BookIllustration
                  illustrationKey={currentPage.illustrationKey}
                  className="h-full w-full"
                />
              </div>

              <div className="space-y-5">
                <p
                  className={`text-slate-900 leading-relaxed ${
                    dyslexiaMode ? 'dyslexia-friendly' : 'font-display'
                  } ${
                    largeText
                      ? 'text-xl sm:text-2xl'
                      : 'text-lg sm:text-xl'
                  }`}
                >
                  {renderHighlightedText(
                    currentPage.text,
                    currentPage.highlightWords,
                  )}
                </p>

                {currentPage.caption && (
                  <p className={`italic text-slate-500 ${reviewTextClass}`}>
                    {currentPage.caption}
                  </p>
                )}

                {speechSupported && (
                  <button
                    type="button"
                    onClick={() => handleSpeak(currentPage.text)}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-amber-50"
                  >
                    {speaking ? (
                      <>
                        <VolumeX className="h-4 w-4 text-[#E85D4A]" />
                        Stop Reading
                      </>
                    ) : (
                      <>
                        <Volume2 className="h-4 w-4 text-[#2A9D8F]" />
                        Read Aloud
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h2 ref={pageHeading} tabIndex={0} onKeyDown={handlePageKeyDown}
                  aria-keyshortcuts="ArrowLeft" title="Use the Left Arrow key to return to the last page"
                  className="scroll-mt-24 font-display text-xl font-bold text-emerald-950">
                  Vocabulary &amp; Review
                </h2>
                <p className="text-sm text-emerald-800 mt-0.5">
                  Review the key words and talk through the questions below.
                </p>
              </div>
              <button
                type="button"
                disabled={!writable}
                onClick={() => toggleComplete(book.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold ${
                  isCompleted(book.id)
                    ? 'bg-emerald-800 text-white'
                    : 'bg-white border border-emerald-300 text-emerald-900 hover:bg-emerald-100'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                {isCompleted(book.id) ? 'Completed!' : 'Mark Book Complete'}
              </button>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 p-5 space-y-3">
                <h3 className="font-display text-lg font-bold text-slate-900 flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-[#E85D4A]" />
                  Vocabulary Words
                </h3>
                <dl className={`space-y-2.5 ${reviewTextClass}`}>
                  {book.vocabulary.map((v) => (
                    <div key={v.word}>
                      <dt className={`font-bold text-slate-900 ${dyslexiaMode ? '' : 'font-display'}`}>
                        {v.word}
                      </dt>
                      <dd className="text-slate-600">{v.definition}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="rounded-2xl border border-slate-200 p-5 space-y-3">
                <h3 className="font-display text-lg font-bold text-slate-900">
                  Comprehension Check
                </h3>
                <ol className={`list-decimal space-y-2 pl-5 text-slate-700 ${reviewTextClass}`}>
                  {book.comprehensionQuestions.map((q, idx) => (
                    <li key={idx}>{q}</li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        )}

        {/* Navigation Controls */}
        <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-5">
          <button
            type="button"
            disabled={pageIndex === 0}
            onClick={() => goToPage(pageIndex - 1)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
          >
            <ArrowLeft className="h-4 w-4" />
            Previous
          </button>

          <div className="hidden sm:flex items-center gap-1.5">
            {book.pages.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => goToPage(idx)}
                aria-label={`Go to page ${idx + 1}`}
                aria-current={pageIndex === idx ? 'page' : undefined}
                className={`h-2.5 rounded-full transition-all ${
                  pageIndex === idx
                    ? 'w-6 bg-[#E85D4A]'
                    : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                }`}
              />
            ))}
            <button
              type="button"
              onClick={() => goToPage(book.pages.length)}
              aria-label="Go to review page"
              aria-current={isEndScreen ? 'page' : undefined}
              className={`h-2.5 rounded-full transition-all ${
                isEndScreen
                  ? 'w-6 bg-[#2A9D8F]'
                  : 'w-2.5 bg-slate-300 hover:bg-slate-400'
              }`}
            />
          </div>

          <button
            type="button"
            disabled={isEndScreen}
            onClick={() => goToPage(pageIndex + 1)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-40"
          >
            {pageIndex === book.pages.length - 1 ? 'Finish & Review' : 'Next'}
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <RelatedActivities phase={book.phase} activityId={book.id} />

      {/* PRINT-ONLY OUTPUT */}
      <div className="hidden print-only">
        {printMode === 'booklet' &&
          bookletSheets.map((sheet) => (
            <div key={sheet.sheetIndex}>
              {/* Front Side */}
              <div className="print-booklet-sheet relative grid grid-cols-2 gap-6 h-[7.2in]">
                <div className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 border-l border-dashed border-slate-400 flex flex-col justify-around items-center py-12">
                  <span className="bg-white px-1 text-[9px] text-slate-400 -rotate-90">
                    STAPLE
                  </span>
                  <span className="bg-white px-1 text-[9px] text-slate-400 -rotate-90">
                    STAPLE
                  </span>
                </div>
                <BookletLogicalPageView item={sheet.front.left} compact />
                <BookletLogicalPageView item={sheet.front.right} compact />
              </div>

              {/* Back Side */}
              <div className="print-booklet-sheet relative grid grid-cols-2 gap-6 h-[7.2in]">
                <div className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 border-l border-dashed border-slate-400" />
                <BookletLogicalPageView item={sheet.back.left} compact />
                <BookletLogicalPageView item={sheet.back.right} compact />
              </div>
            </div>
          ))}

        {printMode === 'portrait' &&
          logicalPages.map((item) => (
            <div
              key={item.logicalPageNumber}
              className="print-portrait-sheet h-[9.4in] pl-4 border-l-2 border-dotted border-slate-300"
            >
              <BookletLogicalPageView item={item} compact={false} />
            </div>
          ))}

        {printMode === 'guide' && (
          <div className="p-6 border border-slate-300 rounded-2xl space-y-5">
            <div className="border-b border-slate-200 pb-3">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                KBS Learn • Booklet Assembly Guide
              </div>
              <h2 className="font-display text-2xl font-bold text-slate-900">
                How to Print, Fold &amp; Staple &ldquo;{book.title}&rdquo;
              </h2>
            </div>

            <ol className="list-decimal pl-5 space-y-3 text-sm text-slate-800">
              <li>
                <strong>Print Settings:</strong> Select{' '}
                <em>Print foldable booklet (double-sided)</em>. In your
                browser&apos;s print dialog, choose <strong>Landscape</strong>{' '}
                orientation, enable <strong>Two-Sided / Duplex</strong>, and
                select <strong>Flip on Short Edge</strong> at{' '}
                <strong>100% scale</strong>.
              </li>
              <li>
                <strong>Single-Sided Alternative:</strong> If your printer does
                not support double-sided printing, use{' '}
                <em>Print full-size pages (single-sided)</em> and staple along the
                left-hand dotted margin.
              </li>
              <li>
                <strong>Stack &amp; Fold:</strong> Keep the double-sided sheets
                in order. Fold the stack in half along the dashed center line so
                the Front Cover faces outward.
              </li>
              <li>
                <strong>Bind the Spine:</strong> Place 2 staples directly on
                the center fold marks, or punch 2 holes through the fold and
                tie with yarn or ribbon.
              </li>
            </ol>

            <div className="text-xs text-slate-500 pt-4 border-t border-slate-200">
              learn.kbs-cloud.com — Free Public Educational Resources
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default BookReaderPage;
