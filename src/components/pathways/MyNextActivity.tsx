import { useId, type ReactNode } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getPathwayStep, MINI_PATHWAYS } from '../../data/miniPathways';
import { useProgress } from '../../hooks/useProgress';
import { useAccount } from '../../profiles/account';
import { customPathwayPath, usePathwayActivities } from './pathwayActivities';

export function MyNextActivity({ fallback = null, heading: Heading = 'h2' }: {
  fallback?: ReactNode;
  heading?: 'h2' | 'h3';
} = {}) {
  const headingId = useId();
  const { data, active } = useAccount();
  const learner = data?.profiles.find(profile => profile.id === active);
  const currentId = learner?.activePathwayId;
  const { isCompleted } = useProgress();
  const custom = learner?.pathways?.find(pathway => pathway.id === currentId);
  const mini = MINI_PATHWAYS.find(pathway => pathway.id === currentId);
  const { activitiesById } = usePathwayActivities(learner, custom);

  const pathway = custom ?? mini;
  if (!pathway) return fallback;

  const path = custom ? customPathwayPath(custom.id) : `/pathways/${pathway.id}`;
  const activities = custom ? custom.steps.map(id => {
    const activity = activitiesById.get(id);
    return { id: activity?.completionId ?? id, title: activity?.title, href: activity?.href, state: { customPathwayId: custom.id } };
  }) : (mini?.steps ?? []).map(step => {
    const { id, title } = getPathwayStep(step);
    return step.kind === 'book'
      ? { id, title, href: `/books/${step.book.slug}`, state: { miniPathwayId: pathway.id } }
      : { id, title, href: `${path}/${id}`, state: undefined };
  });

  const remaining = activities.filter(activity => !isCompleted(activity.id));
  const next = remaining.find(activity => activity.href);
  const allComplete = remaining.length === 0;
  const review = allComplete ? activities.find(activity => activity.href) : undefined;
  const launch = next ?? review;
  const reviewLabel = review === activities[0] ? 'Review from the first activity' : 'Review from the first available activity';
  const earlierUnavailable = next ? remaining.indexOf(next) : 0;

  return (
    <section className="learn-card no-print space-y-3 border-teal-200" aria-labelledby={headingId}>
      <div>
        <Heading id={headingId} className="font-display text-xl font-bold">Next activity</Heading>
        <p className="text-sm text-slate-600">{pathway.title}</p>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        {allComplete && (
          <p className="inline-flex items-center gap-2 text-sm font-semibold text-teal-800">
            <CheckCircle2 size={16} aria-hidden="true" /> All steps complete
          </p>
        )}
        {launch?.href ? (
          <Link to={launch.href} state={launch.state}
            className="inline-flex items-center gap-2 rounded-xl bg-teal-800 px-4 py-2 text-sm font-bold text-white hover:bg-teal-900">
            {review ? reviewLabel : launch.title} <ArrowRight size={16} aria-hidden="true" />
          </Link>
        ) : !allComplete && (
          <p className="text-sm text-slate-700">The remaining activities are unavailable.</p>
        )}
        <Link to={path} className="text-sm font-semibold text-teal-800 underline underline-offset-4">View full pathway</Link>
      </div>
      {earlierUnavailable > 0 && (
        <p className="text-sm text-slate-700">
          {earlierUnavailable === 1 ? 'One earlier activity is unavailable.' : `${earlierUnavailable} earlier activities are unavailable.`}
        </p>
      )}
    </section>
  );
}
