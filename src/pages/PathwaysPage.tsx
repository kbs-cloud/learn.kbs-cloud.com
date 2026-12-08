import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  FileSpreadsheet,
  Grid3X3,
  Puzzle,
} from 'lucide-react';
import { MyNextActivity } from '../components/pathways/MyNextActivity';
import { customPathwayPath } from '../components/pathways/pathwayActivities';
import { BOOKS } from '../data/books';
import { CROSSWORD_PACKS } from '../data/crosswordPacks';
import { MINI_PATHWAYS } from '../data/miniPathways';
import { PHASES, PHASE_MAP } from '../data/phases';
import { WORD_SEARCH_PACKS } from '../data/wordSearchPacks';
import { useProgress } from '../hooks/useProgress';
import { useAccount } from '../profiles/account';

export function PathwaysPage() {
  const { isCompleted } = useProgress();
  const { data, active } = useAccount();
  const learner = data?.profiles.find(profile => profile.id === active);
  const customPathways = learner?.pathways ?? [];
  const { hash } = useLocation();

  useEffect(() => {
    const target = /^#phase-[1-5]$/.test(hash) ? document.getElementById(hash.slice(1)) : null;
    if (target) {
      target.focus({ preventScroll: true });
      target.scrollIntoView();
    }
  }, [hash]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-bold text-slate-900">
          Learning Pathways
        </h1>
      </div>

      <MyNextActivity />

      <nav aria-label="Jump to a learning phase" className="no-print flex flex-wrap gap-2">
        {PHASES.map((phase) => (
          <Link key={phase.id} to={`#phase-${phase.id}`} className="learn-primary">
            {phase.shortName} · {phase.ageRange}
          </Link>
        ))}
      </nav>

      <section aria-labelledby="custom-pathways-heading" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="custom-pathways-heading" className="font-display text-2xl font-bold">Custom Pathways</h2>
          {learner?.role === 'owner' && <Link to="/pathways/custom/new" className="learn-primary">Create a pathway</Link>}
          {data && !learner && <Link to="/profiles" className="learn-primary">Choose a learner</Link>}
        </div>
        {customPathways.length ? (
          <ul className="grid gap-4 sm:grid-cols-2">
            {customPathways.map(pathway => (
              <li key={pathway.id}>
                <Link to={customPathwayPath(pathway.id)} className="learn-card block space-y-2 hover:border-teal-600">
                  <p className="text-sm font-semibold text-teal-800">
                    {pathway.steps.length} {pathway.steps.length === 1 ? 'step' : 'steps'}
                    {learner?.activePathwayId === pathway.id && ' · Active'}
                  </p>
                  <h3 className="flex items-center gap-2 break-words text-xl font-bold">
                    <span className="min-w-0">{pathway.title}</span> <ArrowRight size={18} className="shrink-0" aria-hidden="true" />
                  </h3>
                </Link>
              </li>
            ))}
          </ul>
        ) : learner ? (
          <p className="text-sm text-slate-600">
            {learner.role === 'owner' ? 'Start from scratch or copy a Mini Pathway below.' : 'No custom pathways for this learner yet.'}
          </p>
        ) : <p className="text-sm text-slate-600">Save an ordered plan for a learner and follow it offline.</p>}
      </section>

      <section aria-labelledby="mini-pathways-heading" className="space-y-4">
        <h2 id="mini-pathways-heading" className="font-display text-2xl font-bold">Mini Pathways</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {MINI_PATHWAYS.map((pathway) => {
            const phase = PHASE_MAP[pathway.phase];
            return (
              <article key={pathway.id} className="learn-card space-y-3">
                <div className="space-y-2">
                  <p className="text-sm font-semibold text-teal-800">{phase.gradeRange} · {pathway.steps.length} steps</p>
                  <h3 className="text-xl font-bold">
                    <Link to={`/pathways/${pathway.id}`} className="inline-flex items-center gap-2 hover:text-teal-800 hover:underline">
                      {pathway.title} <ArrowRight size={18} aria-hidden="true" />
                    </Link>
                  </h3>
                  <p className="text-sm text-slate-700">{pathway.goal}</p>
                </div>
                {learner?.role === 'owner' && (
                  <Link to={`/pathways/custom/new?template=${pathway.id}`} aria-label={`Copy ${pathway.title} as a custom pathway`}
                    className="text-sm font-semibold text-teal-800 underline underline-offset-4">
                    Copy as a custom pathway
                  </Link>
                )}
              </article>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="grade-pathways-heading" className="space-y-6">
        <h2 id="grade-pathways-heading" className="font-display text-2xl font-bold">Explore by grade range</h2>
        <nav aria-label="Grade ranges" className="flex flex-wrap gap-2">
          {PHASES.map(({ id, gradeRange }) => (
            <a key={id} href={`#pathways-grade-${id}`} className="learn-primary">{gradeRange}</a>
          ))}
        </nav>

        {PHASES.map((phase) => {
          const phaseBooks = BOOKS.filter((b) => b.phase === phase.id);
          const phaseWordSearches = WORD_SEARCH_PACKS.filter(
            (w) => w.phase === phase.id,
          );
          const phaseCrosswords = CROSSWORD_PACKS.filter(
            (c) => c.phase === phase.id,
          );
          const miniPathway = MINI_PATHWAYS.find((pathway) => pathway.phase === phase.id);
          const firstBook = phaseBooks[0];
          const firstWordSearch = phaseWordSearches[0];
          const startingPoints = [
            miniPathway
              ? { href: `/pathways/${miniPathway.id}`, title: miniPathway.title, format: 'Mini Pathway' }
              : firstBook && { href: `/books/${firstBook.slug}`, title: firstBook.title, format: 'Book' },
            { href: `/worksheets?tab=math&phase=${phase.id}`, title: 'Math Practice', format: 'Worksheet' },
            firstWordSearch && { href: `/word-search?pack=${firstWordSearch.id}`, title: firstWordSearch.title, format: 'Word search' },
          ].filter((point) => point !== undefined);

          const totalItems =
            phaseBooks.length +
            phaseWordSearches.length +
            phaseCrosswords.length;
          const completedCount = [
            ...phaseBooks.map((b) => b.id),
            ...phaseWordSearches.map((w) => w.id),
            ...phaseCrosswords.map((c) => c.id),
          ].filter((id) => isCompleted(id)).length;

          return (
            <section
              key={phase.id}
              id={`phase-${phase.id}`}
              tabIndex={-1}
              aria-labelledby={`pathways-grade-${phase.id}`}
              className={`scroll-mt-24 rounded-3xl border p-6 sm:p-7 shadow-sm ${phase.bgClass} ${phase.borderClass}`}
            >
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div className="space-y-2 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-full border px-3 py-0.5 text-xs font-bold ${phase.badgeClass}`}
                    >
                      {phase.shortName}
                    </span>
                    <span className="text-xs font-bold text-slate-700">
                      {phase.ageRange} • {phase.readingLevel}
                    </span>
                  </div>
                  <h3 id={`pathways-grade-${phase.id}`} tabIndex={-1}
                    className="scroll-mt-24 font-display text-2xl font-bold text-slate-900">
                    {phase.gradeRange} · {phase.name}
                  </h3>
                  <p className="text-xs font-semibold text-slate-700">Reading {phase.readingLevel}</p>
                  <p className="text-sm text-slate-700">{phase.description}</p>
                </div>

                {totalItems > 0 && (
                  <div className="inline-flex items-center gap-2 self-start rounded-xl border border-white/80 bg-white/85 px-3.5 py-2 text-xs font-bold text-slate-800">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    {completedCount} of {totalItems} books and puzzles complete
                  </div>
                )}
              </div>

              <div className="mt-5 grid gap-5 md:grid-cols-2">
                <div className="rounded-2xl bg-white/85 border border-white p-4">
                  <h4 className="font-display text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                    Skills
                  </h4>
                  <ul className="space-y-1.5 text-sm text-slate-700">
                    {phase.skills.map((skill) => (
                      <li key={skill} className="flex items-start gap-2">
                        <span
                          className="mt-1.5 h-2 w-2 rounded-full shrink-0"
                          style={{ backgroundColor: phase.color }}
                        />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl bg-white/85 border border-white p-4 flex flex-col justify-between gap-3">
                  <div>
                    <h4 className="font-display text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                      Available Resources
                    </h4>
                    <div className="flex flex-wrap gap-2 text-xs font-semibold text-slate-700">
                      <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1">
                        <BookOpen className="h-3.5 w-3.5 text-[#E85D4A]" />
                        {phaseBooks.length} Books
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1">
                        <FileSpreadsheet className="h-3.5 w-3.5 text-amber-600" />
                        Math &amp; Printables
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1">
                        <Grid3X3 className="h-3.5 w-3.5 text-[#2A9D8F]" />
                        {phaseWordSearches.length} Word Searches
                      </span>
                      {phaseCrosswords.length > 0 && (
                        <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1">
                          <Puzzle className="h-3.5 w-3.5 text-blue-600" />
                          {phaseCrosswords.length} Crosswords
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="no-print space-y-3 pt-1">
                    <div className="flex flex-wrap gap-2">
                      <Link
                        to={`/books?phase=${phase.id}`}
                        className="inline-flex items-center gap-1 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800"
                      >
                        Open Books <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <Link
                        to={`/activities?phase=${phase.id}&kind=worksheet`}
                        className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                      >
                        Find worksheets
                      </Link>
                      <Link
                        to={`/activities?phase=${phase.id}&kind=word-search`}
                        className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                      >
                        Word searches
                      </Link>
                      {phaseCrosswords.length > 0 && (
                        <Link
                          to={`/activities?phase=${phase.id}&kind=crossword`}
                          className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                        >
                          Crosswords
                        </Link>
                      )}
                    </div>
                    <div className="space-y-2">
                      <h4 className="text-sm font-bold text-slate-900">Suggested starting points</h4>
                      <ul className="grid gap-2 sm:grid-cols-3">
                        {startingPoints.map(({ href, title, format }) => (
                          <li key={href}>
                            <Link to={href} className="block h-full rounded-lg border border-slate-200 bg-white px-3 py-2 hover:border-teal-600">
                              <span className="block text-xs text-slate-600">{format}</span>
                              <span className="text-sm font-semibold text-teal-800">{title}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </section>
    </div>
  );
}

export default PathwaysPage;
