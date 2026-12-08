import { Link, useSearchParams } from 'react-router-dom';
import { ActivityFinder } from '../components/ActivityFinder';
import { getActivities } from '../data/activityCatalog';
import { PHASES } from '../data/phases';
import { usePracticeSets } from '../profiles/practiceSets';
import { getAssignedPracticeSets } from '../profiles/storage';

export function ActivityFinderPage() {
  const { sets, learner } = usePracticeSets();
  const [params] = useSearchParams();
  const phase = PHASES.find(({ id }) => String(id) === params.get('phase'));
  const assigned = getAssignedPracticeSets(learner).filter(({ id }) => !sets.some((set) => set.id === id));
  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-3xl font-bold text-slate-900">Activity Finder</h1>
        <Link to="/practice-sets" className="learn-primary">Manage practice sets</Link>
      </div>
      {phase && (
        <Link to={`/pathways#phase-${phase.id}`} className="inline-block text-sm font-semibold text-teal-800 underline underline-offset-4">
          {phase.shortName} overview · {phase.ageRange}
        </Link>
      )}
      <div className="learn-card">
        <ActivityFinder activities={getActivities([...sets, ...assigned])} rememberFilters
          canCreatePathway={learner?.role === 'owner'} />
      </div>
    </section>
  );
}
