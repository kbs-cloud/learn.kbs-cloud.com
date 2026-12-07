import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Compass,
  FileSpreadsheet,
  Grid3X3,
  Printer,
  Puzzle,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { BookIllustration } from '../components/BookIllustration';
import { MyNextActivity } from '../components/pathways/MyNextActivity';
import { BOOKS } from '../data/books';
import { CROSSWORD_PACKS } from '../data/crosswordPacks';
import { PHASES, PHASE_MAP } from '../data/phases';
import { WORD_SEARCH_PACKS } from '../data/wordSearchPacks';

export function HomePage() {
  const featuredBooks = [BOOKS[0], BOOKS[2], BOOKS[4], BOOKS[6]].filter(Boolean);

  return (
    <div className="space-y-12">
      <MyNextActivity />

      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-amber-200/80 bg-gradient-to-br from-[#FFF8EC] via-[#FDFBF7] to-[#EEF6FF] p-6 sm:p-10 shadow-sm">
        <div className="max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-300 bg-white/90 px-3.5 py-1 text-xs font-bold text-amber-900">
            <Sparkles className="h-3.5 w-3.5 text-[#E85D4A]" />
            100% Free • Public • Ad-Free • Print-Ready
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-tight">
            Free books, worksheets &amp; puzzles that grow with every learner.
          </h1>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Explore progressive leveled books (including foldable printable
            booklets), early-level tracing &amp; math sheets, word searches, and
            crosswords for ages 3–12. Built for families, homeschoolers, and
            classrooms—no sign-ups required.
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              to="/pathways"
              className="inline-flex items-center gap-2 rounded-xl bg-[#E85D4A] px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#d64c3a] transition-colors"
            >
              <Compass className="h-4 w-4" />
              Explore Learning Phases
            </Link>
            <Link
              to="/books"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-amber-50 transition-colors"
            >
              <BookOpen className="h-4 w-4" />
              Browse {BOOKS.length} Free Books
            </Link>
            <Link
              to="/worksheets"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-amber-50 transition-colors"
            >
              <Printer className="h-4 w-4" />
              Print Worksheets
            </Link>
          </div>
        </div>
      </section>

      {/* Browse by Learning Phase */}
      <section className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900">
              Browse by Learning Phase
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Every resource is rated from Phase 1 (Pre-K) to Phase 5 (Grades 5–6).
            </p>
          </div>
          <Link
            to="/pathways"
            className="hidden sm:inline-flex items-center gap-1 text-sm font-semibold text-[#E85D4A] hover:underline"
          >
            Full roadmap <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {PHASES.map((phase) => (
            <Link
              key={phase.id}
              to={`/books?phase=${phase.id}`}
              className={`group rounded-2xl border p-4 transition-all hover:-translate-y-0.5 hover:shadow-md ${phase.bgClass} ${phase.borderClass}`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-xs font-bold ${phase.badgeClass}`}
                >
                  {phase.shortName}
                </span>
                <span className="text-xs font-semibold text-slate-600">
                  {phase.ageRange}
                </span>
              </div>
              <h3 className="mt-3 font-display text-base font-bold text-slate-900 group-hover:underline">
                {phase.name}
              </h3>
              <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                {phase.gradeRange} • {phase.readingLevel}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* 4 Core Studios */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Link
          to="/books"
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:border-rose-300 hover:shadow-md transition-all"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-100 text-[#E85D4A]">
            <BookOpen className="h-6 w-6" />
          </div>
          <h3 className="mt-4 font-display text-lg font-bold text-slate-900">
            Progressive Books
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            {BOOKS.length} illustrated stories &amp; non-fiction readers with
            read-aloud and foldable booklet printing.
          </p>
        </Link>

        <Link
          to="/worksheets"
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:border-amber-300 hover:shadow-md transition-all"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
            <FileSpreadsheet className="h-6 w-6" />
          </div>
          <h3 className="mt-4 font-display text-lg font-bold text-slate-900">
            Printable Worksheets
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            Letter tracing, custom name practice, math drills (Phases 1–5),
            cut-out flashcards &amp; shapes.
          </p>
        </Link>

        <Link
          to="/word-search"
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:border-teal-300 hover:shadow-md transition-all"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-100 text-[#2A9D8F]">
            <Grid3X3 className="h-6 w-6" />
          </div>
          <h3 className="mt-4 font-display text-lg font-bold text-slate-900">
            Word Searches
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            {WORD_SEARCH_PACKS.length} themed packs plus a custom word-list
            generator with answer keys.
          </p>
        </Link>

        <Link
          to="/crosswords"
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:border-blue-300 hover:shadow-md transition-all"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
            <Puzzle className="h-6 w-6" />
          </div>
          <h3 className="mt-4 font-display text-lg font-bold text-slate-900">
            Crossword Puzzles
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            {CROSSWORD_PACKS.length} interactive &amp; printable crosswords for
            older kids plus a custom clue builder.
          </p>
        </Link>
      </section>

      {/* Featured Books */}
      <section className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900">
              Featured Leveled Books
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Read on any device or print as a double-sided foldable booklet.
            </p>
          </div>
          <Link
            to="/books"
            className="inline-flex items-center gap-1 text-sm font-semibold text-[#E85D4A] hover:underline"
          >
            All books <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featuredBooks.map((book) => {
            const pInfo = PHASE_MAP[book.phase];
            return (
              <Link
                key={book.id}
                to={`/books/${book.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition-all"
              >
                <div className="aspect-[400/260] w-full bg-amber-50/40 border-b border-slate-100 p-2">
                  <BookIllustration
                    illustrationKey={book.coverIllustrationKey}
                    className="h-full w-full"
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded-full border px-2 py-0.5 text-[11px] font-bold ${pInfo.badgeClass}`}
                    >
                      {pInfo.shortName} • {book.readingLevel}
                    </span>
                    <span className="text-xs text-slate-500">
                      {book.ageRange}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-base font-bold text-slate-900 group-hover:text-[#E85D4A]">
                    {book.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-600 line-clamp-2">
                    {book.subtitle}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Trust & Print Banner */}
      <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="flex gap-3">
            <ShieldCheck className="h-6 w-6 text-[#2A9D8F] shrink-0 mt-0.5" />
            <div>
              <h3 className="font-display font-bold text-slate-900">
                Safe &amp; Private by Design
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Practice without signing in. Each learner can keep their own
                progress on this device or sync it with a KBS Cloud account.
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <Printer className="h-6 w-6 text-[#E85D4A] shrink-0 mt-0.5" />
            <div>
              <h3 className="font-display font-bold text-slate-900">
                Ink-Smart Print Layouts
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Every worksheet, puzzle, and book switches to a clean white
                print layout—including foldable half-page booklets!
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <Compass className="h-6 w-6 text-blue-600 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-display font-bold text-slate-900">
                Clear Skill Progression
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Move smoothly from Pre-K letter tracing and 1-sentence books to
                Grade 5–6 ecosystems and crosswords.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
