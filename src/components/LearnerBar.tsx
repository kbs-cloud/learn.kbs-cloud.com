import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { browseWithoutSaving, selectProfile, useAccount } from '../profiles/account';

export function LearnerBar() {
  const { active, data } = useAccount();
  const [open, setOpen] = useState(false);
  const [choice, setChoice] = useState(active);
  const [pin, setPin] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const toggle = useRef<HTMLButtonElement>(null);
  const chooser = useRef<HTMLSelectElement>(null);
  const pinInput = useRef<HTMLInputElement>(null);
  const focusAfterSubmit = useRef<'toggle' | 'retry' | null>(null);

  useEffect(() => {
    if (open) chooser.current?.focus();
  }, [open]);

  useLayoutEffect(() => {
    if (busy) return;
    const target = focusAfterSubmit.current;
    focusAfterSubmit.current = null;
    if (target === 'toggle') toggle.current?.focus();
    if (target === 'retry') {
      (pinInput.current ?? chooser.current)?.focus();
      pinInput.current?.select();
    }
  }, [busy, error, open]);

  if (!data) return null;
  const learner = data.profiles.find(p => p.id === active);
  const button = 'rounded-md px-2 py-1 font-semibold text-teal-800 underline underline-offset-2';
  return <section aria-label="Current learner" className="no-print mb-5 border-b border-amber-200 pb-3 text-sm">
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
      <span role="status">{learner ? <>{learner.access === 'read' ? 'Viewing work for ' : 'Saving work for '}<strong>{learner.name}</strong></> :
        'Browsing without a learner'}</span>
      {data.profiles.length ? <button type="button" ref={toggle} className={button} aria-expanded={open} disabled={busy} onClick={() => {
        setChoice(active); setPin(''); setError(''); setOpen(!open);
      }}>{learner ? 'Switch learner' : 'Choose a learner to save progress'}</button> :
        <Link to="/profiles" className={button}>Add a learner to save progress</Link>}
    </div>
    {open && <form className="mt-2 flex flex-wrap items-end gap-3" onSubmit={async event => {
      event.preventDefault();
      if (busy) return;
      setBusy(true);
      setError('');
      try {
        if (choice) await selectProfile(choice,pin); else browseWithoutSaving();
        focusAfterSubmit.current = 'toggle';
        setOpen(false); setPin('');
      } catch (reason) {
        focusAfterSubmit.current = 'retry';
        setError(reason instanceof Error ? reason.message : 'Could not switch learners. Try again.');
      } finally { setBusy(false); }
    }}>
      <label className="grid min-w-0 gap-1">Learner<select ref={chooser} className="max-w-full rounded-md border bg-white p-2" value={choice}
        disabled={busy} onChange={event => { setChoice(event.target.value); setPin(''); setError(''); }}>
        <option value="">Browse without saving</option>
        {data.profiles.map(p => <option key={p.id} value={p.id}>{p.name}{p.access === 'read' ? ' · View only' : ''}</option>)}
      </select></label>
      {choice && data.pins[choice] && <label className="grid gap-1">Profile PIN<input ref={pinInput} className="w-28 rounded-md border bg-white p-2"
        required type="password" inputMode="numeric" pattern="[0-9]{4,8}" maxLength={8} value={pin} autoComplete="off" disabled={busy}
        onChange={event => { setPin(event.target.value); setError(''); }} /></label>}
      <button disabled={busy} className="rounded-md bg-teal-800 px-3 py-2 font-semibold text-white">
        {choice ? 'Use selected learner' : 'Browse without saving'}
      </button>
      <Link to="/profiles" className={button}>Manage profiles</Link>
      {error && <p role="alert" className="w-full font-semibold text-rose-800">{error}</p>}
    </form>}
  </section>;
}
