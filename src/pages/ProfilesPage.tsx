import { useEffect, useMemo, useRef, useState, type ReactNode, type Ref } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BookOpen, Check, Cloud, LockKeyhole, UsersRound } from 'lucide-react';
import { AccountMenu } from '../components/AccountMenu';
import { MyNextActivity } from '../components/pathways/MyNextActivity';
import { getActivities } from '../data/activityCatalog';
import { createProfile, importProfile, lock, loginWithKBS, notice, refresh, renameProfile, report,
  isPreferredLearner, rememberLearner, selectProfile, setPin, share, storageLabel, useAccount } from '../profiles/account';
import { usePracticeSets } from '../profiles/practiceSets';
import { device, edit, getAssignedPracticeSets, type Grant, type Profile, type Workspace } from '../profiles/storage';

const field = (form: FormData, key: string) => String(form.get(key) || '');

function ActionForm({ action, children, className = '', onError = report }: {
  action: (data: FormData) => Promise<void>; children: ReactNode; className?: string;
  onError?: (error: unknown) => void;
}) {
  const [busy,setBusy] = useState(false);
  return <form className={className} onSubmit={async e => {
    e.preventDefault();
    if (busy) return;
    const form = e.currentTarget;
    setBusy(true);
    try { notice(''); await action(new FormData(form)); form.reset(); }
    catch (err) { onError(err); } finally { setBusy(false); }
  }}><fieldset disabled={busy} className="flex min-w-0 flex-wrap items-end gap-2">{children}</fieldset></form>;
}
function PinField({ label = 'Profile PIN', name = 'pin', optional = false }: { label?: string; name?: string; optional?: boolean }) {
  return <label>{label}<input name={name} type="password" autoComplete="off" inputMode="numeric"
    pattern="[0-9]{4,8}" maxLength={8} required={!optional} placeholder="4–8 digits" /></label>;
}
function Sharing({ p }: { p: Profile }) {
  const [feedback, setFeedback] = useState<{ email: string; action: 'granted' | 'updated' | 'removed' } | null>(null);
  const [error, setError] = useState('');

  function clearFeedback() {
    setFeedback(null);
    setError('');
  }

  function showError(reason: unknown) {
    setError(reason instanceof Error ? reason.message : 'Could not update access. Please try again.');
  }

  return <details><summary>Share learner</summary>
    <p>Give a KBS account access to {p.name}’s pathways and progress. Use the same email to update someone’s access.</p>
    {p.grants.map(g => <div key={g.email} className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 py-2">
      <span className="min-w-0 break-words">{g.email} · {g.role} · {g.access === 'write' ? 'Can edit progress' : 'Can view'}</span>
      <ActionForm onError={showError} action={async () => {
        clearFeedback();
        await share(p.id,g,true);
        setFeedback({ email: g.email, action: 'removed' });
      }}><button aria-label={`Remove access for ${g.email}`}>Remove access</button></ActionForm>
    </div>)}
    <ActionForm className="mt-3" onError={showError} action={async f => {
      clearFeedback();
      const email = field(f,'email').trim().toLowerCase();
      const action = p.grants.some(grant => grant.email === email) ? 'updated' : 'granted';
      await share(p.id,{ email, role: field(f,'role') as Grant['role'], access: field(f,'access') as Grant['access'] });
      setFeedback({ email, action });
    }}>
      <label>KBS account email<input type="email" name="email" required maxLength={254} /></label>
      <label>Role<select name="role"><option value="teacher">Teacher</option><option value="student">Student</option></select></label>
      <label>Permission<select name="access"><option value="read">Can view</option><option value="write">Can edit progress</option></select></label>
      <button>Grant access</button>
    </ActionForm>
    <div role="status" className="break-words text-sm text-teal-900">
      {feedback?.action === 'granted' && (
        <p>Access granted to <strong>{feedback.email}</strong>. Ask them to sign in to KBS Learn with that email and open <strong>{p.name}</strong> under Learner profiles.</p>
      )}
      {feedback?.action === 'updated' && <p>Access to {p.name} updated for <strong>{feedback.email}</strong>.</p>}
      {feedback?.action === 'removed' && <p>Access to {p.name} removed for <strong>{feedback.email}</strong>.</p>}
    </div>
    {error && <p role="alert" className="text-sm font-semibold text-red-800">{error}</p>}
  </details>;
}
function ProfileDetail({ p, pinned, cloud, headingRef }: {
  p: Profile; pinned: boolean; cloud: boolean; headingRef: Ref<HTMLHeadingElement>;
}) {
  const { state } = useLocation();
  const returnToHistory = state?.focusLearnerId === p.id && typeof state?.historyActivityId === 'string';
  const historyGroup = returnToHistory ? state.historyGroup : undefined;
  const { sets } = usePracticeSets();
  useEffect(() => {
    if (returnToHistory && (historyGroup === 'completed' || historyGroup === 'favorites')) {
      document.getElementById(`learner-history-${historyGroup}-${state.historyActivityId}`)?.focus();
    }
  }, [historyGroup, returnToHistory, state]);
  const activities = useMemo(() => new Map(getActivities([...getAssignedPracticeSets(p), ...sets])
    .map(activity => [activity.completionId ?? activity.id, activity])), [p, sets]);
  return <section className="learn-card space-y-5">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div><div className="text-sm font-semibold text-teal-700">Selected learner</div>
        <h2 ref={headingRef} tabIndex={-1} className="scroll-mt-24 font-display text-2xl font-bold break-words">{p.name}</h2></div>
      <button onClick={lock}><LockKeyhole size={15} /> Close profile</button>
    </div>
    {cloud && !pinned && <label className="!flex items-center gap-2">
      <input type="checkbox" checked={isPreferredLearner()} onChange={e => rememberLearner(e.target.checked)} />
      Open {p.name} by default on this browser
    </label>}
    <MyNextActivity heading="h3" fallback={(
      <Link className="learn-primary" to="/pathways"><BookOpen size={16} aria-hidden="true" /> Explore learning pathways</Link>
    )} />
    <div className="grid grid-cols-2 gap-3">
      <div className="rounded-xl bg-teal-50 p-4"><strong className="block text-3xl">{p.completedIds.length}</strong>Activities completed</div>
      <div className="rounded-xl bg-amber-50 p-4"><strong className="block text-3xl">{p.favoriteIds.length}</strong>Favorites</div>
    </div>
    {p.access === 'read' && <p>You can view this learner’s work. Their owner manages editing access.</p>}
    {(['Completed activities','Favorites'] as const).map((title,i) => {
      const group = i ? 'favorites' : 'completed';
      const ids = i ? p.favoriteIds : p.completedIds;
      const linkedActivities = ids.flatMap(id => {
        const activity = activities.get(id);
        return activity ? [{ id, activity }] : [];
      });
      const unavailable = ids.length - linkedActivities.length;
      return <details key={title} open={!i || historyGroup === group || undefined}><summary>{title} ({ids.length})</summary>
        {ids.length ? <ul className="my-2 list-disc space-y-1 pl-5">
          {linkedActivities.map(({ id, activity }) => (
            <li key={id} className="break-words">
              <Link id={`learner-history-${group}-${id}`} to={activity.href}
                state={{ fromLearnerProfile: p.id, historyGroup: group, historyActivityId: id }}
                className="scroll-mt-24 font-medium text-teal-800 underline underline-offset-4">{activity.title}</Link>
            </li>
          ))}
          {unavailable > 0 && (
            <li className="text-sm text-slate-600">
              {unavailable === 1 ? '1 activity is' : `${unavailable} activities are`} unavailable on this device.
            </li>
          )}
        </ul> : <p>{i ? 'Favorite books will appear here.' : 'Finished books, worksheets, puzzles, and practice will appear here.'}</p>}
      </details>;
    })}
    {p.role === 'owner' && <details><summary>Learner name</summary>
      <ActionForm action={async f => { await renameProfile(field(f,'name')); notice('Learner name saved.'); }}>
        <label>Name or nickname<input name="name" required maxLength={60} defaultValue={p.name} /></label><button>Save name</button>
      </ActionForm></details>}
    <details><summary>{pinned ? 'Change device PIN' : 'Set a device PIN'}</summary>
      <p>A PIN prompts before opening this profile on this browser. Account sharing permissions apply across devices.</p>
      <ActionForm action={async f => { await setPin(field(f,'pin'),field(f,'current')); notice('Device PIN updated.'); }}>
        {pinned && <PinField label="Current PIN" name="current" />}
        <PinField label={pinned ? 'New PIN (blank to remove)' : 'Choose a PIN'} optional={pinned} /><button>Save PIN</button>
      </ActionForm></details>
    {cloud && p.role === 'owner' && <Sharing p={p} />}
  </section>;
}
export function ProfilesPage() {
  const { key, data, active, status } = useAccount();
  const [local,setLocal] = useState<Workspace | null>(null);
  const [openedId, setOpenedId] = useState('');
  const headingRef = useRef<HTMLHeadingElement>(null);
  const cloud = key !== device;
  const p = data?.profiles.find(p => p.id === active);
  const findingLearners = cloud && !data?.profiles.length && (status === 'Checking for updates…' || status === 'Syncing…');
  useEffect(() => { if (cloud) void edit(device).then(setLocal).catch(report); },[cloud,key]);
  useEffect(() => {
    if (openedId && openedId === p?.id) headingRef.current?.focus();
  }, [openedId, p?.id]);
  return <div className="learn-profiles space-y-5">
    <div className="flex items-center gap-3"><UsersRound size={30} className="text-teal-700" />
      <h1 className="font-display text-3xl font-bold">Learner profiles</h1></div>
    {new URLSearchParams(location.search).get('signin') === 'failed' &&
      <p role="alert">Sign-in could not be completed. Start again when you’re ready.</p>}
    {!data ? <p role="status">Opening learner profiles…</p> : <section className="learn-card flex flex-wrap items-center justify-between gap-4">
      <div><h2 className="font-bold flex items-center gap-2"><Cloud size={18} />{cloud ? key : 'Learning on this device'}</h2>
        <p>{cloud ? storageLabel() : 'Sign in to sync progress. If someone shared a learner with you, use the email they added.'}</p></div>
      {cloud ? <div className="flex flex-wrap items-center gap-2"><ActionForm action={refresh}><button>Sync now</button></ActionForm>
        <AccountMenu email={key} /></div>
        : <button type="button" className="learn-primary" onClick={() => loginWithKBS()}>Sign in with KBS Cloud</button>}
    </section>}
    {data && <div className="grid items-start gap-5 lg:grid-cols-[minmax(16rem,1fr)_minmax(0,2fr)]">
      <div className="learn-card space-y-4"><h2 className="font-display text-xl font-bold">Your learners</h2>
        {findingLearners ? <p role="status">Finding your learners…</p> :
          data.profiles.length === 0 && (
            <p className="break-words">{cloud && status === 'Synced with KBS Cloud'
              ? <>Add a learner, or ask the learner’s owner to share access with <strong>{key}</strong>.</>
              : cloud
                ? 'No account learners are available on this device yet. Try Sync now when you’re back online.'
                : 'Add a learner to start tracking work.'}</p>
          )}
        {!active && data.profiles.length > 0 && <p>Open a learner to see their pathways and progress.</p>}
        {data.profiles.map(profile => <div className="border-b border-slate-100 pb-3" key={profile.id}>
          <div className="flex flex-wrap items-center gap-2 font-bold">{profile.name}
            {data.pins[profile.id] && <LockKeyhole size={14} aria-label="PIN enabled" />}</div>
          {(profile.role !== 'owner' || profile.id === active) && <p className="text-xs capitalize">
            {profile.id === active && 'Selected learner'}
            {profile.role !== 'owner' && <>
              {profile.id === active && ' · '}Shared with you as a {profile.role}
              {' · '}{profile.access === 'read' ? 'View only' : 'Can edit progress'}
            </>}</p>}
          {profile.id !== active && <ActionForm className="mt-2" action={async f => {
            await selectProfile(profile.id,field(f,'pin'));
            setOpenedId(profile.id);
          }}>
            {data.pins[profile.id] && <PinField />}<button>Open {profile.name}</button>
          </ActionForm>}
        </div>)}
        <ActionForm action={f => createProfile(field(f,'name'))}><label>New learner<input name="name" required maxLength={60} placeholder="Name or nickname" /></label><button>Add learner</button></ActionForm>
        {cloud && local && <details><summary>Copy a device profile</summary>
          <p>Copy this device’s saved work into your account once. Continue in the account copy to sync future work.</p>
          {local.profiles.map(profile => <div className="mt-3" key={profile.id}>{data.imported[profile.id] ?
            <span className="inline-flex items-center gap-1"><Check size={15} />{profile.name} copied</span> :
            <ActionForm action={f => importProfile(profile.id,field(f,'pin'))}>
              {local.pins[profile.id] && <PinField />}<button>Copy {profile.name}</button>
            </ActionForm>}</div>)}
        </details>}
      </div>
      {p ? <ProfileDetail key={p.id} p={p} cloud={cloud} pinned={!!data.pins[p.id]} headingRef={headingRef} /> :
        <section className="learn-card"><h2 className="font-display text-xl font-bold">Browse and print</h2>
          <p>Open a learner when you want to save favorites or record completed work.</p>
          <Link className="learn-primary" to="/worksheets">Open worksheets</Link></section>}
    </div>}
  </div>;
}
