import { useId } from 'react';
import { Link } from 'react-router-dom';
import { ACTIVITIES, type ActivityResource } from '../data/activityCatalog';
import { PHASE_MAP } from '../data/phases';
import type { PhaseId } from '../types/curriculum';

const kinds: Record<ActivityResource['kind'], string> = {
  book: 'Book',
  worksheet: 'Worksheet',
  'word-search': 'Word search',
  crossword: 'Crossword',
  practice: 'Practice',
};
const broadSkills = new Set(['Reading Comprehension', 'Vocabulary', 'Recall', 'Math & Logic']);

export function RelatedActivities({ phase, activityId }: { phase: PhaseId; activityId: string }) {
  const headingId = useId();
  const current = ACTIVITIES.find((resource) => resource.id === activityId);
  const peers = ACTIVITIES.filter((resource) => resource.phase === phase && resource.id !== activityId);
  const related = peers
    .map((resource) => ({
      resource,
      skillMatches: resource.skills.filter((skill) => !broadSkills.has(skill) && current?.skills.includes(skill)).length,
    }))
    .filter(({ skillMatches }) => skillMatches > 0)
    .sort((left, right) => right.skillMatches - left.skillMatches ||
      Number(left.resource.kind === current?.kind) - Number(right.resource.kind === current?.kind))
    .slice(0, 3)
    .map(({ resource }) => resource);
  const suggestions = related.length ? related : peers
    .filter((resource, index) => peers.findIndex((candidate) => candidate.kind === resource.kind) === index)
    .slice(0, 3);
  const phaseName = PHASE_MAP[phase].shortName;

  return (
    <section aria-labelledby={headingId} className="learn-card no-print space-y-3">
      <h2 id={headingId} className="font-display text-lg font-bold">
        {related.length ? 'Related activities' : `More in ${phaseName}`}
      </h2>
      <ul className="grid gap-2 sm:grid-cols-3">
        {suggestions.map((resource) => (
          <li key={resource.id}>
            <Link to={resource.href} className="block h-full rounded-lg border border-slate-200 px-3 py-2 hover:border-teal-600">
              <span className="block text-xs text-slate-600">{kinds[resource.kind]}</span>
              <span className="break-words text-sm font-semibold text-teal-800 underline-offset-4 hover:underline">{resource.title}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold text-teal-800">
        <Link to={`/activities?phase=${phase}`} className="underline underline-offset-4">Browse all {phaseName} activities</Link>
        <Link to={`/pathways#phase-${phase}`} className="underline underline-offset-4">{phaseName} overview</Link>
      </div>
    </section>
  );
}
