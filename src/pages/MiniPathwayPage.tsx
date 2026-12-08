import { ArrowLeft, CheckCircle2, Printer } from 'lucide-react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { ActivatePathwayButton } from '../components/pathways/ActivatePathwayButton';
import { FlashcardPractice } from '../components/practice/FlashcardPractice';
import { FractionCheckIn } from '../components/practice/FractionCheckIn';
import { RelatedActivities } from '../components/RelatedActivities';
import { FractionsLearningPacket } from '../components/worksheets/FractionsLearningPacket';
import { PathwayWorksheet } from '../components/worksheets/PathwayWorksheet';
import { getPathwayStep, MINI_PATHWAYS } from '../data/miniPathways';
import { PHASE_MAP } from '../data/phases';
import { useProgress } from '../hooks/useProgress';
import { usePageTitle } from '../hooks/usePageTitle';
import { MINI_PATHWAY_IDS } from '../types/pathways';
import { activityReturn } from '../utils/activityReturn';

const backLink = 'inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900';
const actionClass = 'inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700';

export function MiniPathwayPage() {
  const { pathwayId, stepId } = useParams();
  const { state } = useLocation();
  const { learner, isCompleted, toggleComplete, writable } = useProgress();
  const pathway = MINI_PATHWAYS.find(({ id }) => id === pathwayId);
  const path = pathway ? `/pathways/${pathway.id}` : '/pathways';
  const step = pathway?.steps.find((entry) => getPathwayStep(entry).id === stepId);
  usePageTitle(step ? getPathwayStep(step).title : pathway?.title);
  const sourceLink = activityReturn(state, learner);
  const backToPathway = !sourceLink && (
    <Link to={path} className={`no-print ${backLink}`}>
      <ArrowLeft size={16} aria-hidden="true" /> Back to {pathway?.title ?? 'pathways'}
    </Link>
  );

  if (!pathway || (stepId && (!step || step.kind === 'book'))) {
    return (
      <div className="space-y-4">
        <h1 className="font-display text-3xl font-bold">Activity unavailable</h1>
        {backToPathway}
      </div>
    );
  }

  if (step?.kind === 'worksheet') {
    const { id, title } = getPathwayStep(step);
    const completed = isCompleted(id);
    return (
      <div className="space-y-6 print:space-y-0">
        <div className="no-print space-y-4">
          {backToPathway}
          <h1 className="sr-only">{title}</h1>
          <div className="flex flex-wrap items-center gap-3">
            <button type="button" className={actionClass} onClick={() => window.print()}>
              <Printer size={16} /> Print worksheet
            </button>
            {writable ? (
              <button type="button" className="learn-primary" aria-pressed={completed} onClick={() => toggleComplete(id)}>
                <CheckCircle2 size={16} /> {completed ? 'Completed' : 'Mark complete'}
              </button>
            ) : completed && <span className="text-sm font-semibold text-teal-800">Completed</span>}
          </div>
        </div>
        <PathwayWorksheet id={step.worksheet} pathway={pathway.title} />
        <RelatedActivities phase={pathway.phase} activityId={id} />
      </div>
    );
  }

  if (step?.kind === 'flashcards') {
    return (
      <div className="space-y-5">
        {backToPathway}
        <h1 className="sr-only">{step.deck.title}</h1>
        <p className="text-slate-700">{step.description}</p>
        <FlashcardPractice key={step.deck.id} focusedDeck={step.deck} />
        <RelatedActivities phase={pathway.phase} activityId={getPathwayStep(step).id} />
      </div>
    );
  }

  if (step?.kind === 'check-in') {
    return (
      <div className="space-y-5 print:space-y-0">
        <Link to={path} className={`${backLink} no-print`}><ArrowLeft size={16} /> Back to {pathway.title}</Link>
        <FractionCheckIn path={path} pathway={pathway.title} />
        <RelatedActivities phase={pathway.phase} activityId={getPathwayStep(step).id} />
      </div>
    );
  }

  const steps = pathway.steps.map((entry) => {
    const details = getPathwayStep(entry);
    return {
      ...details,
      entry,
      completed: isCompleted(details.id),
      to: entry.kind === 'book' ? `/books/${entry.book.slug}` : `${path}/${details.id}`,
      state: entry.kind === 'book' ? { miniPathwayId: pathway.id } : undefined,
    };
  });
  const completed = steps.filter((entry) => entry.completed).length;
  const next = steps.find((entry) => !entry.completed);
  const hasPacket = pathway.id === MINI_PATHWAY_IDS.fractionsInTheKitchen;
  const hideInPacket = hasPacket ? 'no-print' : '';
  return (
    <section className="max-w-3xl space-y-5 print:max-w-none print:space-y-0">
      {!sourceLink && (
        <Link to="/pathways" className={`${backLink} ${hideInPacket}`}><ArrowLeft size={16} /> Back to pathways</Link>
      )}
      <div className={`space-y-2 ${hideInPacket}`}>
        <p className="text-sm font-semibold text-teal-800">{PHASE_MAP[pathway.phase].gradeRange}</p>
        <h1 className="font-display text-3xl font-bold">{pathway.title}</h1>
        <p className="text-slate-700">{pathway.goal}</p>
        {learner && <p className="text-sm font-semibold text-teal-800">{completed} of {pathway.steps.length} steps complete</p>}
      </div>
      {next && (
        <div className="no-print flex flex-wrap items-center gap-x-3 gap-y-2">
          <Link to={next.to} state={next.state} className={actionClass} aria-describedby="mini-pathway-next">
            {completed ? 'Continue pathway' : 'Start pathway'}
          </Link>
          <p id="mini-pathway-next" className="min-w-0 text-sm text-slate-700">Next activity: {next.title}</p>
        </div>
      )}
      <div className="flex flex-wrap gap-2 empty:hidden print:block">
        <ActivatePathwayButton pathwayId={pathway.id} />
        {hasPacket && (
          <>
            <Link to="/math-lessons/what-is-a-fraction" className="learn-primary no-print">Read the fractions lessons</Link>
            <FractionsLearningPacket pathway={pathway} />
          </>
        )}
      </div>
      <ol className={`list-decimal space-y-3 pl-7 marker:font-bold marker:text-teal-800 ${hideInPacket}`}>
        {steps.map(({ id, title, format, entry, completed, to, state }) => (
          <li key={id} className="learn-card">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-600">
              <span>{format} · {entry.minutes}</span>
              {completed && (
                <span className="inline-flex items-center gap-1 font-semibold text-teal-800">
                  <CheckCircle2 size={16} aria-hidden="true" /> Complete
                </span>
              )}
            </div>
            <h2 className="mt-1 text-xl font-bold">
              <Link to={to} state={state}
                className="underline decoration-teal-700/40 underline-offset-4 hover:decoration-teal-700">
                {title}
              </Link>
            </h2>
            <p className="mt-2 text-sm text-slate-700">{entry.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
