import { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import { assignPathway, useAccount } from '../../profiles/account';
import type { CustomPathway } from '../../profiles/storage';
import { findActivePathway } from './pathwayActivities';

export function AssignPathway({ pathway }: { pathway: CustomPathway }) {
  const { active, data } = useAccount();
  const effectId = useId();
  const [targetId, setTargetId] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const targets = data?.profiles.filter(profile => profile.role === 'owner' && profile.id !== active) ?? [];
  const target = targets.find(profile => profile.id === targetId);
  const currentPathway = findActivePathway(target);

  return (
    <details className="learn-profiles learn-card">
      <summary className="font-semibold">Assign a copy</summary>
      <p>Give another learner their own copy of this pathway. Their progress is tracked separately.</p>
      {targets.length > 0 ? (
        <form onSubmit={async event => {
          event.preventDefault();
          if (!target || busy) return;
          setBusy(true);
          setError('');
          setMessage('');
          try {
            await assignPathway(pathway, target.id);
            setMessage(`Assigned to ${target.name}. This is now their active pathway.`);
            setTargetId('');
          } catch (err) {
            setError(err instanceof Error ? err.message : 'Could not assign this pathway.');
          } finally {
            setBusy(false);
          }
        }}>
          <fieldset disabled={busy} className="flex flex-wrap items-end gap-2">
            <label>
              Learner
              <select required value={targetId} onChange={event => {
                setTargetId(event.target.value);
                setMessage('');
                setError('');
              }}>
                <option value="">Choose a learner</option>
                {targets.map(profile => <option key={profile.id} value={profile.id}>{profile.name}</option>)}
              </select>
            </label>
            <button type="submit" disabled={!target} aria-describedby={target ? effectId : undefined}>
              {target ? `Assign copy to ${target.name}` : 'Assign copy'}
            </button>
          </fieldset>
          {target && (
            <p id={effectId} className="mt-2 text-sm text-slate-700">
              This becomes the active pathway for {target.name}.
              {currentPathway && <> Their current pathway, <strong>{currentPathway.title}</strong>, stays saved.</>}
            </p>
          )}
        </form>
      ) : <p>Add a learner in <Link to="/profiles">Learner profiles</Link> to assign a copy.</p>}
      {message && <p role="status">{message}</p>}
      {error && <p role="alert">{error}</p>}
    </details>
  );
}
