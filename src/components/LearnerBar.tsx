import { useState } from 'react';
import { Link } from 'react-router-dom';
import { lock, report, selectProfile, useAccount } from '../profiles/account';

export function LearnerBar() {
  const { active, data } = useAccount();
  const [open, setOpen] = useState(false);
  const [choice, setChoice] = useState(active);
  const [pin, setPin] = useState('');
  const [busy, setBusy] = useState(false);
  if (!data) return null;
  const learner = data.profiles.find(p => p.id === active);
  const button = 'rounded-md px-2 py-1 font-semibold text-teal-800 underline underline-offset-2';
  return <section aria-label="Current learner" className="no-print mb-5 border-b border-amber-200 pb-3 text-sm">
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
      <span>{learner ? <>{learner.access === 'read' ? 'Viewing work for ' : 'Saving work for '}<strong>{learner.name}</strong></> :
        'Browsing without a learner'}</span>
      {data.profiles.length ? <button className={button} aria-expanded={open} onClick={() => {
        setChoice(active); setPin(''); setOpen(!open);
      }}>{learner ? 'Switch learner' : 'Choose a learner to save progress'}</button> :
        <Link to="/profiles" className={button}>Add a learner to save progress</Link>}
    </div>
    {open && <form className="mt-2 flex flex-wrap items-end gap-3" onSubmit={async event => {
      event.preventDefault();
      if (busy) return;
      setBusy(true);
      try {
        if (choice) await selectProfile(choice,pin); else lock();
        setOpen(false); setPin('');
      } catch (error) { report(error); } finally { setBusy(false); }
    }}>
      <label className="grid gap-1">Learner<select aria-label="Learner" className="rounded-md border bg-white p-2" value={choice}
        onChange={event => { setChoice(event.target.value); setPin(''); }}>
        <option value="">Browse without saving</option>
        {data.profiles.map(p => <option key={p.id} value={p.id}>{p.name}{p.access === 'read' ? ' · View only' : ''}</option>)}
      </select></label>
      {choice && data.pins[choice] && <label className="grid gap-1">Profile PIN<input className="w-28 rounded-md border bg-white p-2"
        required type="password" inputMode="numeric" pattern="[0-9]{4,8}" maxLength={8} value={pin} autoComplete="off"
        onChange={event => setPin(event.target.value)} /></label>}
      <button disabled={busy} className="rounded-md bg-teal-800 px-3 py-2 font-semibold text-white">Apply</button>
      <Link to="/profiles" className={button}>Manage profiles</Link>
    </form>}
  </section>;
}
