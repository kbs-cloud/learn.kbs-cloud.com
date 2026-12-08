import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, CheckCircle2, Trash2 } from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ActivityFinder } from '../components/ActivityFinder';
import { ActivatePathwayButton } from '../components/pathways/ActivatePathwayButton';
import { AssignPathway } from '../components/pathways/AssignPathway';
import { customPathwayPath, findActivePathway, usePathwayActivities } from '../components/pathways/pathwayActivities';
import type { ActivityResource } from '../data/activityCatalog';
import { getPathwayStep, MINI_PATHWAYS } from '../data/miniPathways';
import { PHASE_MAP } from '../data/phases';
import { useProgress } from '../hooks/useProgress';
import { removePathway, savePathway, useAccount } from '../profiles/account';
import type { Profile } from '../profiles/storage';
import { activityReturn } from '../utils/activityReturn';
import { pathwayStepLimit, pathwayTitleLimit, type CustomPathway } from '../types/pathways';

const backClass = 'inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900';
const primaryClass = 'inline-flex items-center gap-2 rounded-xl bg-teal-800 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-900 disabled:opacity-50';

export function CustomPathwayPage() {
  const { customPathwayId } = useParams();
  const { data, active } = useAccount();
  const learner = data?.profiles.find(profile => profile.id === active);
  const pathway = learner?.pathways?.find(entry => entry.id === customPathwayId);
  const { activitiesById } = usePathwayActivities(learner, pathway);
  const { isCompleted, toggleComplete, writable } = useProgress();

  if (!pathway) return <PathwayUnavailable loading={!data} hasLearner={!!learner} />;

  const rows = pathway.steps.map(id => {
    const activity = activitiesById.get(id);
    const completionId = activity?.completionId ?? id;
    return { id, activity, completionId, completed: isCompleted(completionId) };
  });
  const completedCount = rows.filter(row => row.completed).length;
  const nextActivity = rows.find(row => !row.completed && row.activity)?.activity;
  const activityState = { customPathwayId: pathway.id };

  return (
    <section className="max-w-3xl space-y-5">
      <Link to="/pathways" className={backClass}><ArrowLeft size={16} /> Back to pathways</Link>
      <div className="space-y-2">
        <h1 className="font-display text-3xl font-bold break-words">{pathway.title}</h1>
        {learner?.activePathwayId === pathway.id && <p className="text-sm font-semibold text-teal-800">
          Active for {learner.name}
        </p>}
        <p className="text-sm font-semibold text-teal-800">{completedCount} of {rows.length} steps complete</p>
      </div>
      {nextActivity && (
        <div className="no-print flex flex-wrap items-center gap-x-3 gap-y-2">
          <Link to={nextActivity.href} state={activityState} aria-describedby="pathway-next-activity" className={primaryClass}>
            Open next activity <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <p id="pathway-next-activity" className="min-w-0 text-sm text-slate-700">{nextActivity.title}</p>
        </div>
      )}
      {learner?.role === 'owner' && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-3">
            <ActivatePathwayButton pathwayId={pathway.id} />
            <Link to={`${customPathwayPath(pathway.id)}/edit`} className="learn-primary">Edit pathway</Link>
            <Link to="/profiles" className="text-sm font-semibold text-teal-800 underline underline-offset-4">Manage learner sharing</Link>
          </div>
          <AssignPathway pathway={pathway} />
        </div>
      )}
      <ol className="list-decimal space-y-3 pl-7 marker:font-bold marker:text-teal-800">
        {rows.map(({ id, activity, completionId, completed }) => (
          <li key={id} className="learn-card space-y-2">
            {activity ? (
              <>
                {activity.phase && <p className="text-sm text-slate-600">{PHASE_MAP[activity.phase].gradeRange}</p>}
                <h2 className="text-xl font-bold break-words">
                  <Link to={activity.href} state={activityState}
                    className="underline decoration-teal-700/40 underline-offset-4 hover:decoration-teal-700">
                    {activity.title}
                  </Link>
                </h2>
              </>
            ) : <p className="font-semibold">Activity unavailable</p>}
            {activity && writable && (activity.kind === 'worksheet' || !activity.completionId) ? (
              <button type="button" className="learn-primary" aria-pressed={completed} onClick={() => toggleComplete(completionId)}>
                <CheckCircle2 size={16} aria-hidden="true" /> {completed ? 'Completed' : 'Mark complete'}
              </button>
            ) : completed && (
              <p className="flex items-center gap-1 text-sm font-semibold text-teal-800">
                <CheckCircle2 size={16} aria-hidden="true" /> Complete
              </p>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}

export function CustomPathwayEditPage() {
  const { customPathwayId } = useParams();
  const [search] = useSearchParams();
  const { data, active } = useAccount();
  const learner = data?.profiles.find(profile => profile.id === active);
  const pathway = learner?.pathways?.find(entry => entry.id === customPathwayId);
  const template = MINI_PATHWAYS.find(entry => entry.id === search.get('template'));

  if (learner?.role !== 'owner' || (customPathwayId && !pathway)) {
    return <PathwayUnavailable loading={!data} hasLearner={!!learner} />;
  }

  return (
    <CustomPathwayForm key={pathway?.id ?? template?.id ?? 'new'} learner={learner} pathway={pathway}
      initialTitle={pathway?.title ?? template?.title ?? ''}
      initialSteps={pathway?.steps ?? template?.steps.map(step => getPathwayStep(step).id) ?? []} />
  );
}

function CustomPathwayForm({ learner, pathway, initialTitle, initialSteps }: {
  learner: Profile;
  pathway?: CustomPathway;
  initialTitle: string;
  initialSteps: string[];
}) {
  const navigate = useNavigate();
  const { state } = useLocation();
  const source = activityReturn(state, learner);
  const finderSearch = source && typeof source.to === 'object' ? source.to.search : undefined;
  const { activities, activitiesById, sets } = usePathwayActivities(learner, pathway, true);
  const [title, setTitle] = useState(initialTitle);
  const [steps, setSteps] = useState(initialSteps);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const draftHeading = useRef<HTMLHeadingElement>(null);
  const draftSteps = useRef<HTMLOListElement>(null);
  const focusAfterEdit = useRef<{ index: number; move?: -1 | 1 } | null>(null);
  const backPath = pathway ? customPathwayPath(pathway.id) : '/pathways';
  const currentPathway = findActivePathway(learner);

  useEffect(() => {
    const target = focusAfterEdit.current;
    if (!target) return;
    focusAfterEdit.current = null;
    const row = draftSteps.current?.children[target.index] as HTMLLIElement | undefined;
    const moveButton = target.move ? row?.querySelector<HTMLButtonElement>(`[data-move="${target.move}"]:enabled`) : undefined;
    (moveButton ?? row ?? draftHeading.current)?.focus();
  }, [steps]);

  function addStep(activity: ActivityResource) {
    if (saving) return;
    if (steps.includes(activity.id)) {
      setMessage(`${activity.title} is already in the pathway.`);
      return;
    }
    if (steps.length >= pathwayStepLimit) {
      setMessage(`A pathway can have up to ${pathwayStepLimit} activities.`);
      return;
    }
    setSteps([...steps, activity.id]);
    setError('');
    setMessage(`Added ${activity.title}.`);
  }

  function moveStep(index: number, offset: -1 | 1) {
    const target = index + offset;
    const reordered = [...steps];
    [reordered[index], reordered[target]] = [reordered[target], reordered[index]];
    focusAfterEdit.current = { index: target, move: offset };
    setSteps(reordered);
    setMessage(`Moved ${activitiesById.get(steps[index])?.title ?? 'activity'} to step ${target + 1}.`);
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving) return;
    if (!title.trim() || !steps.length) {
      setError('Enter a pathway name and add at least one activity.');
      return;
    }
    const id = pathway?.id ?? crypto.randomUUID();
    const practiceSets = sets.filter(set => steps.includes(`spelling-${set.id}`));
    const activate = !pathway && (event.nativeEvent as SubmitEvent).submitter?.getAttribute('value') === 'start';
    setSaving(true);
    setError('');
    try {
      await savePathway({ id, title: title.trim(), steps, practiceSets }, { activate });
      navigate(customPathwayPath(id), { replace: true });
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Could not save the pathway.');
    } finally {
      setSaving(false);
    }
  }

  async function remove() {
    if (!pathway) return;
    setSaving(true);
    setError('');
    try {
      await removePathway(pathway.id);
      navigate('/pathways', { replace: true });
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Could not delete the pathway.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="space-y-5">
      {!source && (
        <Link to={backPath} className={backClass}><ArrowLeft size={16} /> {pathway ? 'Back to pathway' : 'Back to pathways'}</Link>
      )}
      <h1 className="font-display text-3xl font-bold">{pathway ? 'Edit pathway' : 'Create a custom pathway'}</h1>
      <div className="grid items-start gap-6 lg:grid-cols-2">
        <div className="learn-card space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 id="pathway-draft" ref={draftHeading} tabIndex={-1} className="scroll-mt-24 font-display text-xl font-bold">Your pathway</h2>
            <a href="#pathway-activities" className="text-sm font-semibold text-teal-800 underline underline-offset-4">Find activities to add</a>
          </div>
          <form onSubmit={save} className="space-y-4">
            <fieldset disabled={saving} className="min-w-0 space-y-4">
              <label className="block space-y-1 text-sm font-bold">
                Pathway name
                <input value={title} onChange={event => setTitle(event.target.value)} required maxLength={pathwayTitleLimit}
                  className="block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-normal" />
              </label>
              {steps.length ? (
                <ol ref={draftSteps} className="list-decimal space-y-2 pl-6 marker:font-bold">
                  {steps.map((id, index) => {
                    const label = activitiesById.get(id)?.title ?? 'Unavailable activity';
                    return (
                      <li key={id} tabIndex={-1} className="scroll-mt-24 rounded-xl border border-slate-200 p-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="min-w-0 break-words text-sm font-semibold">{label}</span>
                          <div className="flex flex-wrap gap-1">
                            <button type="button" className="learn-primary min-h-10 min-w-10 justify-center" aria-label={`Move ${label} up`} data-move={-1}
                              disabled={index === 0} onClick={() => moveStep(index, -1)}><ArrowUp size={14} /></button>
                            <button type="button" className="learn-primary min-h-10 min-w-10 justify-center" aria-label={`Move ${label} down`} data-move={1}
                              disabled={index === steps.length - 1} onClick={() => moveStep(index, 1)}><ArrowDown size={14} /></button>
                            <button type="button" className="learn-primary min-h-10 min-w-10 justify-center" aria-label={`Remove ${label}`}
                              onClick={() => {
                                focusAfterEdit.current = { index: Math.min(index, steps.length - 2) };
                                setSteps(steps.filter(stepId => stepId !== id));
                                setMessage(`Removed ${label}.`);
                              }}><Trash2 size={14} /></button>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              ) : <p className="text-sm text-slate-600">Add books, worksheets, puzzles, or practice from the activity finder.</p>}
              <div className="flex flex-wrap gap-2">
                <button type="submit" className={pathway ? primaryClass : 'learn-primary'}>Save pathway</button>
                {!pathway && (
                  <button type="submit" value="start" className={primaryClass} aria-describedby="start-pathway-help">
                    Save and start pathway
                  </button>
                )}
              </div>
              {!pathway && (
                <p id="start-pathway-help" className="text-sm text-slate-600">
                  Start this pathway to set the next activity for {learner.name}.
                  {currentPathway && <> This replaces <strong>{currentPathway.title}</strong> as the active pathway.</>}
                </p>
              )}
            </fieldset>
          </form>
          {pathway && (confirmDelete ? (
            <div className="space-y-2 border-t border-slate-200 pt-3" aria-label="Confirm deletion">
              <p className="text-sm font-semibold">Delete this pathway from {learner.name}?</p>
              <div className="flex flex-wrap gap-2">
                <button type="button" className="learn-primary text-red-800" disabled={saving} onClick={() => void remove()}>
                  Delete pathway
                </button>
                <button type="button" className="learn-primary" disabled={saving} onClick={() => setConfirmDelete(false)}>Cancel</button>
              </div>
            </div>
          ) : (
            <button type="button" disabled={saving} className="text-sm font-semibold text-red-800 underline" onClick={() => setConfirmDelete(true)}>
              Delete pathway…
            </button>
          ))}
          {error && <p role="alert" className="text-sm font-semibold text-red-800">{error}</p>}
          <p role="status" className="text-sm text-teal-800">{saving ? 'Saving…' : message}</p>
        </div>
        <section aria-labelledby="pathway-activities" className="min-w-0 space-y-3">
          <div className="sticky top-18 z-10 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-200 bg-[#FDFBF7] px-3 py-2 lg:static">
            <h2 id="pathway-activities" tabIndex={-1} className="scroll-mt-24 font-display text-xl font-bold">Add activities</h2>
            {steps.length > 0 && (
              <a href="#pathway-draft" className="text-sm font-semibold text-teal-800 underline underline-offset-4">
                Review {steps.length} {steps.length === 1 ? 'activity' : 'activities'}
              </a>
            )}
          </div>
          {steps.length >= pathwayStepLimit && (
            <p role="status" className="text-sm text-slate-600">This pathway has {pathwayStepLimit} activities. Remove one to add another.</p>
          )}
          <ActivityFinder activities={activities} onSelect={addStep} selectedIds={steps} initialSearch={finderSearch}
            selectionDisabled={saving || steps.length >= pathwayStepLimit} />
        </section>
      </div>
    </section>
  );
}

function PathwayUnavailable({ loading, hasLearner }: { loading: boolean; hasLearner: boolean }) {
  if (loading) return <p role="status" className="text-sm text-slate-700">Loading learner profile…</p>;

  return (
    <section className="space-y-4">
      <h1 className="font-display text-3xl font-bold">Pathway unavailable</h1>
      <p className="text-slate-700">
        {hasLearner ? 'This pathway is unavailable for the selected learner.' : 'Select a learner to open a custom pathway.'}
      </p>
      <Link to={hasLearner ? '/pathways' : '/profiles'} className={backClass}>
        <ArrowLeft size={16} /> {hasLearner ? 'Back to pathways' : 'Choose a learner'}
      </Link>
    </section>
  );
}
