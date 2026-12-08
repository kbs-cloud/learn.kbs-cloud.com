import { Link } from 'react-router-dom';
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

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-bold text-slate-900">
          Learning Pathways
        </h1>
      </div>

      <MyNextActivity />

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

      <section aria-labelledby="phase-pathways-heading" className="space-y-6">
        <div>
          <h2 id="phase-pathways-heading" className="font-display text-2xl font-bold">Explore all five phases</h2>
          <p className="mt-2 max-w-2xl text-slate-600">
            A clear progression from Pre-K to Grade 6. Pick a phase to see what
            skills are covered and jump straight into matching books, worksheets,
            and puzzles.
          </p>
        </div>

        {PHASES.map((phase) => {
          const phaseBooks = BOOKS.filter((b) => b.phase === phase.id);
          const phaseWordSearches = WORD_SEARCH_PACKS.filter(
            (w) => w.phase === phase.id,
          );
          const phaseCrosswords = CROSSWORD_PACKS.filter(
            (c) => c.phase === phase.id,
          );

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
              className={`rounded-3xl border p-6 sm:p-7 shadow-sm ${phase.bgClass} ${phase.borderClass}`}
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
                      {phase.ageRange} • {phase.gradeRange} •{' '}
                      {phase.readingLevel}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-slate-900">
                    {phase.name}
                  </h3>
                  <p className="text-sm text-slate-700">{phase.description}</p>
                </div>

                {totalItems > 0 && (
                  <div className="inline-flex items-center gap-2 self-start rounded-xl border border-white/80 bg-white/85 px-3.5 py-2 text-xs font-bold text-slate-800">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    {completedCount} / {totalItems} completed
                  </div>
                )}
              </div>

              <div className="mt-5 grid gap-5 md:grid-cols-2">
                <div className="rounded-2xl bg-white/85 border border-white p-4">
                  <h4 className="font-display text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                    Key Skills in {phase.shortName}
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

                  <div className="flex flex-wrap gap-2 pt-1">
                    <Link
                      to={`/books?phase=${phase.id}`}
                      className="inline-flex items-center gap-1 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800"
                    >
                      Open Books <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      to={`/worksheets?phase=${phase.id}`}
                      className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                    >
                      Open Worksheets
                    </Link>
                    <Link
                      to="/word-search"
                      className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                    >
                      Word Search
                    </Link>
                    {phaseCrosswords.length > 0 && (
                      <Link
                        to="/crosswords"
                        className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                      >
                        Crosswords
                      </Link>
                    )}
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
