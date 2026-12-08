import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigationType, useSearchParams } from 'react-router-dom';
import {
  BookOpen,
  CheckCircle2,
  Clock,
  Heart,
  Printer,
  Scissors,
  Search,
} from 'lucide-react';
import { BookIllustration } from '../components/BookIllustration';
import { BOOKS } from '../data/books';
import { PHASES, PHASE_MAP } from '../data/phases';
import { useProgress } from '../hooks/useProgress';
import type { BookCategory } from '../types/curriculum';

const CATEGORIES: BookCategory[] = [
  'Phonics',
  'Stories',
  'Nature & Science',
  'Math & Logic',
  'World & History',
];

export function BooksPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { key: locationKey, state } = useLocation();
  const navigationType = useNavigationType();
  const phaseFilter = PHASES.find(({ id }) => String(id) === searchParams.get('phase'))?.id;
  const categoryFilter = CATEGORIES.find((category) => category === searchParams.get('topic'));
  const urlQuery = searchParams.get('q') ?? '';
  const [query, setQuery] = useState(urlQuery);
  const searchInput = useRef<HTMLInputElement>(null);
  const favoritesOnly = searchParams.get('favorites') === '1';
  const libraryParams = new URLSearchParams(searchParams);
  if (query) libraryParams.set('q', query);
  else libraryParams.delete('q');
  const bookLibrarySearch = libraryParams.toString();
  const [showFoldGuide, setShowFoldGuide] = useState(false);

  const { writable, isCompleted, isFavorite, toggleFavorite } = useProgress();

  useEffect(() => {
    if (navigationType !== 'REPLACE') setQuery(urlQuery);
  }, [locationKey, navigationType, urlQuery]);

  useEffect(() => {
    if (typeof state?.focusBook === 'string') {
      document.getElementById(`library-book-${state.focusBook}`)?.focus();
    }
  }, [locationKey, state]);

  const filteredBooks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BOOKS.filter((book) => {
      if (phaseFilter && book.phase !== phaseFilter) return false;
      if (categoryFilter && book.category !== categoryFilter) return false;
      if (favoritesOnly && !isFavorite(book.id)) return false;
      if (q) {
        const hay =
          `${book.title} ${book.subtitle} ${book.description} ${book.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [phaseFilter, categoryFilter, favoritesOnly, query, isFavorite]);

  function updateFilter(key: string, value?: string) {
    if (value) libraryParams.set(key, value);
    else libraryParams.delete(key);
    setSearchParams(libraryParams, { replace: true });
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-slate-900">
            Progressive Book Library
          </h1>
          <p className="mt-1 text-slate-600">
            Find books from Pre-K through sixth grade. Read with audio or print
            a booklet.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowFoldGuide((v) => !v)}
          className="inline-flex items-center gap-2 self-start rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-bold text-amber-950 hover:bg-amber-100"
        >
          <Scissors className="h-4 w-4 text-[#E85D4A]" />
          {showFoldGuide
            ? 'Hide Booklet Folding Guide'
            : 'How to Print & Staple Into a Real Book'}
        </button>
      </div>

      {phaseFilter !== undefined && (
        <div className="no-print flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold text-teal-800">
          <Link to={`/pathways#phase-${phaseFilter}`} className="underline underline-offset-4">{PHASE_MAP[phaseFilter].shortName} overview</Link>
          <Link to={`/activities?phase=${phaseFilter}`} className="underline underline-offset-4">Browse all {PHASE_MAP[phaseFilter].shortName} activities</Link>
        </div>
      )}

      {showFoldGuide && (
        <div className="rounded-2xl border border-amber-300 bg-amber-50/70 p-5 text-sm text-slate-800 space-y-3">
          <div className="flex items-center gap-2 font-display font-bold text-base text-slate-900">
            <Printer className="h-5 w-5 text-[#E85D4A]" />
            Turn Any KBS Learn Book Into a Real Folded &amp; Stapled Booklet
          </div>
          <ol className="grid gap-3 sm:grid-cols-4 text-xs sm:text-sm">
            <li className="rounded-xl bg-white p-3 border border-amber-200">
              <strong className="block font-display text-slate-900 mb-1">
                1. Open Any Book
              </strong>
              Open a book and choose <strong>Print book</strong>. Select{' '}
              <em>Print foldable booklet</em> or <em>Print full-size pages</em>.
            </li>
            <li className="rounded-xl bg-white p-3 border border-amber-200">
              <strong className="block font-display text-slate-900 mb-1">
                2. Printer Settings
              </strong>
              For a half-page folded book, set{' '}
              <strong>Layout: Landscape</strong>,{' '}
              <strong>Two-Sided: Flip on Short Edge</strong>, and{' '}
              <strong>Scale: 100%</strong>.
            </li>
            <li className="rounded-xl bg-white p-3 border border-amber-200">
              <strong className="block font-display text-slate-900 mb-1">
                3. Stack &amp; Fold
              </strong>
              Keep the printed sheets stacked in order with the Front Cover
              facing down/outside, then fold the stack neatly in half along the
              dashed center line.
            </li>
            <li className="rounded-xl bg-white p-3 border border-amber-200">
              <strong className="block font-display text-slate-900 mb-1">
                4. Staple the Spine
              </strong>
              Place 2 staples on the center fold marks (or punch 2 holes and
              tie with yarn/ribbon for a kid-safe binding!).
            </li>
          </ol>
        </div>
      )}

      {/* Filters */}
      <div className="rounded-2xl border border-amber-200/80 bg-white p-4 sm:p-5 shadow-sm space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="search"
              ref={searchInput}
              aria-label="Search books"
              value={query}
              onChange={(event) => {
                const value = event.target.value;
                setQuery(value);
                updateFilter('q', value);
              }}
              placeholder="Search titles, topics, or categories..."
              className="w-full rounded-xl border border-slate-300 pl-9 pr-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
            />
          </div>

          <button
            type="button"
            aria-pressed={favoritesOnly}
            onClick={() => updateFilter('favorites', favoritesOnly ? undefined : '1')}
            className={`inline-flex items-center gap-1.5 self-start rounded-xl border px-3.5 py-2 text-sm font-semibold transition-colors ${
              favoritesOnly
                ? 'border-rose-300 bg-rose-50 text-rose-700'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Heart
              className={`h-4 w-4 ${favoritesOnly ? 'fill-rose-500 text-rose-500' : ''}`}
            />
            Favorites Only
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 mr-1">
            Grade range
          </span>
          <button
            type="button"
            aria-pressed={!phaseFilter}
            onClick={() => updateFilter('phase')}
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
              !phaseFilter
                ? 'bg-slate-900 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            All grades
          </button>
          {PHASES.map((p) => (
            <button
              key={p.id}
              type="button"
              aria-pressed={phaseFilter === p.id}
              onClick={() => updateFilter('phase', String(p.id))}
              className={`rounded-full border px-3 py-1 text-xs font-semibold ${
                phaseFilter === p.id
                  ? 'bg-slate-900 text-white border-slate-900'
                  : `${p.badgeClass} hover:opacity-85`
              }`}
            >
              {p.gradeRange}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 mr-1">
            Topic
          </span>
          <button
            type="button"
            aria-pressed={!categoryFilter}
            onClick={() => updateFilter('topic')}
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
              !categoryFilter
                ? 'bg-slate-900 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            All Topics
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              aria-pressed={categoryFilter === cat}
              onClick={() => updateFilter('topic', cat)}
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                categoryFilter === cat
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Book Grid */}
      {filteredBooks.length === 0 ? (
        <div className="space-y-3 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-600">
          <p>No books matched your filters.</p>
          <button type="button" className="learn-primary" onClick={() => {
            setQuery('');
            setSearchParams({}, { replace: true });
            searchInput.current?.focus();
          }}>
            Clear filters
          </button>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredBooks.map((book) => {
            const pInfo = PHASE_MAP[book.phase];
            const completed = isCompleted(book.id);
            const favorite = isFavorite(book.id);
            const readerState = { bookLibrarySearch, bookLibrarySlug: book.slug };

            return (
              <div
                key={book.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition-all"
              >
                <Link
                  to={`/books/${book.slug}`}
                  state={readerState}
                  aria-label={`Open ${book.title}`}
                  className="relative aspect-[400/260] w-full bg-amber-50/40 border-b border-slate-100 p-3 block"
                >
                  <BookIllustration
                    illustrationKey={book.coverIllustrationKey}
                    className="h-full w-full"
                  />
                  {completed && (
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-emerald-800 px-2.5 py-0.5 text-[11px] font-bold text-white shadow-sm">
                      <CheckCircle2 className="h-3 w-3" />
                      Read
                    </span>
                  )}
                </Link>

                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${pInfo.badgeClass}`}
                    >
                      {pInfo.gradeRange} • {book.readingLevel}
                    </span>
                    <button
                      type="button"
                      disabled={!writable}
                      onClick={() => toggleFavorite(book.id)}
                      aria-label={`Favorite ${book.title}`}
                      aria-pressed={favorite}
                      className="rounded-full p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-500"
                    >
                      <Heart
                        className={`h-4 w-4 ${favorite ? 'fill-rose-500 text-rose-500' : ''}`}
                      />
                    </button>
                  </div>

                  <Link id={`library-book-${book.slug}`} to={`/books/${book.slug}`} state={readerState}
                    className="group mt-2.5 scroll-mt-24">
                    <h2 className="font-display text-lg font-bold text-slate-900 group-hover:text-[#E85D4A]">
                      {book.title}
                    </h2>
                  </Link>
                  <p className="text-xs font-semibold text-slate-500 mt-0.5">
                    {book.category} • {book.ageRange}
                  </p>
                  <p className="mt-2 text-sm text-slate-600 line-clamp-2 flex-1">
                    {book.description}
                  </p>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                      <Clock className="h-3.5 w-3.5" />
                      {book.readMinutes} min • {book.pages.length} pages
                    </span>
                    <Link
                      to={`/books/${book.slug}`}
                      state={readerState}
                      aria-label={`Read and print ${book.title}`}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      Read &amp; Print
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default BooksPage;
