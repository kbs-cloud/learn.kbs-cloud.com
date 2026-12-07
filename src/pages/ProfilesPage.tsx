import { useEffect, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Check, Cloud, LockKeyhole, UsersRound } from 'lucide-react';
import { BOOKS } from '../data/books';
import { CROSSWORD_PACKS } from '../data/crosswordPacks';
import { FLASHCARD_DECKS } from '../data/flashcards';
import { QUIZ_PACKS } from '../data/quizPacks';
import { SPELLING_PACKS } from '../data/spellingPacks';
import { WORD_SEARCH_PACKS } from '../data/wordSearchPacks';
import { createProfile, importProfile, lock, logout, notice, refresh, renameProfile, report,
  isPreferredLearner, rememberLearner, selectProfile, setPin, share, storageLabel, useAccount } from '../profiles/account';
import { device, edit, type Grant, type Profile, type Workspace } from '../profiles/storage';

const activities = new Map<string,string>();
for (const [prefix, items] of [
  ['', [...BOOKS, ...CROSSWORD_PACKS, ...WORD_SEARCH_PACKS]], ['flashcard-', FLASHCARD_DECKS],
  ['quiz-', QUIZ_PACKS], ['spelling-', SPELLING_PACKS],
] as const) for (const item of items) activities.set(prefix + item.id,item.title);
const field = (form: FormData, key: string) => String(form.get(key) || '');

function ActionForm({ action, children, className = '' }: {
  action: (data: FormData) => Promise<void>; children: ReactNode; className?: string;
}) {
  const [busy,setBusy] = useState(false);
  return <form className={className} onSubmit={async e => {
    e.preventDefault();
    if (busy) return;
    const form = e.currentTarget;
    setBusy(true);
    try { notice(''); await action(new FormData(form)); form.reset(); }
    catch (err) { report(err); } finally { setBusy(false); }
  }}><fieldset disabled={busy} className="flex min-w-0 flex-wrap items-end gap-2">{children}</fieldset></form>;
}
function PinField({ label = 'Profile PIN', name = 'pin', optional = false }: { label?: string; name?: string; optional?: boolean }) {
  return <label>{label}<input name={name} type="password" autoComplete="off" inputMode="numeric"
    pattern="[0-9]{4,8}" maxLength={8} required={!optional} placeholder="4–8 digits" /></label>;
}
function Sharing({ p }: { p: Profile }) {
  return <details><summary>Shared access</summary>
    <p>Give a KBS account access to {p.name}’s progress. Only the owner can change who has access.</p>
    {p.grants.map(g => <div key={g.email} className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 py-2">
      <span>{g.email} · {g.role} · {g.access === 'write' ? 'Can edit' : 'Can view'}</span>
      <ActionForm action={() => share(p.id,g,true)}><button>Remove access</button></ActionForm>
    </div>)}
    <ActionForm className="mt-3" action={async f => {
      await share(p.id,{ email: field(f,'email'), role: field(f,'role') as Grant['role'], access: field(f,'access') as Grant['access'] });
      notice('Shared access saved.');
    }}>
      <label>KBS account email<input type="email" name="email" required maxLength={254} /></label>
      <label>Role<select name="role"><option value="teacher">Teacher</option><option value="student">Student</option></select></label>
      <label>Permission<select name="access"><option value="read">Can view</option><option value="write">Can edit progress</option></select></label>
      <button>Save access</button>
    </ActionForm>
  </details>;
}
function ProfileDetail({ p, pinned, cloud }: { p: Profile; pinned: boolean; cloud: boolean }) {
  return <section className="learn-card space-y-5">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div><div className="text-sm font-semibold text-teal-700">Selected learner</div>
        <h2 className="font-display text-2xl font-bold break-words">{p.name}</h2></div>
      <button onClick={lock}><LockKeyhole size={15} /> Close profile</button>
    </div>
    <div className="grid grid-cols-2 gap-3">
      <div className="rounded-xl bg-teal-50 p-4"><strong className="block text-3xl">{p.completedIds.length}</strong>Activities completed</div>
      <div className="rounded-xl bg-amber-50 p-4"><strong className="block text-3xl">{p.favoriteIds.length}</strong>Favorites</div>
    </div>
    {p.access === 'read' && <p>You can view this learner’s work. Their owner manages editing access.</p>}
    {cloud && !pinned && <label className="!flex items-center gap-2">
      <input type="checkbox" checked={isPreferredLearner()} onChange={e => rememberLearner(e.target.checked)} />
      Open {p.name} by default on this browser
    </label>}
    <Link className="learn-primary" to="/pathways"><BookOpen size={16} /> {p.access === 'write' ? 'Continue learning' : 'View pathways'}</Link>
    {(['Completed activities','Favorites'] as const).map((title,i) => {
      const ids = i ? p.favoriteIds : p.completedIds;
      return <details key={title} open={!i || undefined}><summary>{title} ({ids.length})</summary>
        {ids.length ? <ul className="my-2 list-disc space-y-1 pl-5">{ids.map(id =>
          <li key={id}>{activities.get(id) || id}</li>)}</ul> : <p>{i ? 'Favorite books will appear here.' : 'Finished books, puzzles, and practice packs will appear here.'}</p>}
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
  const { key, data, active } = useAccount();
  const [local,setLocal] = useState<Workspace | null>(null);
  const cloud = key !== device;
  useEffect(() => { if (cloud) void edit(device).then(setLocal).catch(report); },[cloud,key]);
  const p = data?.profiles.find(p => p.id === active);
  return <div className="learn-profiles space-y-5">
    <div className="flex items-center gap-3"><UsersRound size={30} className="text-teal-700" />
      <h1 className="font-display text-3xl font-bold">Learner profiles</h1></div>
    {new URLSearchParams(location.search).get('signin') === 'failed' &&
      <p role="alert">Sign-in could not be completed. Start again when you’re ready.</p>}
    {!data ? <p role="status">Opening learner profiles…</p> : <section className="learn-card flex flex-wrap items-center justify-between gap-4">
      <div><h2 className="font-bold flex items-center gap-2"><Cloud size={18} />{cloud ? key : 'Learning on this device'}</h2>
        <p>{cloud ? storageLabel() : 'Create a learner for each student. Sign in when you want to sync across devices.'}</p></div>
      {cloud ? <div className="flex gap-2"><ActionForm action={refresh}><button>Sync now</button></ActionForm>
        <ActionForm action={logout}><button>Sign out</button></ActionForm></div>
        : <a className="learn-primary" href="/api/auth/login">Sign in with KBS Cloud</a>}
    </section>}
    {data && <div className="grid items-start gap-5 lg:grid-cols-[minmax(16rem,1fr)_minmax(0,2fr)]">
      <div className="learn-card space-y-4"><h2 className="font-display text-xl font-bold">Your learners</h2>
        {data.profiles.length === 0 && <p>Add a learner or copy a profile from this device to start tracking work.</p>}
        {data.profiles.map(profile => <div className="border-b border-slate-100 pb-3" key={profile.id}>
          <div className="flex flex-wrap items-center gap-2 font-bold">{profile.name}
            {data.pins[profile.id] && <LockKeyhole size={14} aria-label="PIN enabled" />}</div>
          {(profile.role !== 'owner' || profile.id === active) && <p className="text-xs capitalize">
            {profile.id === active && 'Selected learner'} {profile.role !== 'owner' && ` · ${profile.role} · ${profile.access === 'read' ? 'View only' : 'Can edit progress'}`}</p>}
          {profile.id !== active && <ActionForm className="mt-2" action={f => selectProfile(profile.id,field(f,'pin'))}>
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
      {p ? <ProfileDetail key={p.id} p={p} cloud={cloud} pinned={!!data.pins[p.id]} /> :
        <section className="learn-card"><h2 className="font-display text-xl font-bold">Browse and print</h2>
          <p>Open a learner when you want to save favorites or record completed work.</p>
          <Link className="learn-primary" to="/worksheets">Open worksheets</Link></section>}
    </div>}
  </div>;
}
