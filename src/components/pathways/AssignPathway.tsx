import { useState } from 'react';
import { Link } from 'react-router-dom';
import { assignPathway, useAccount } from '../../profiles/account';
import { device, type CustomPathway } from '../../profiles/storage';

export function AssignPathway({ pathway }: { pathway: CustomPathway }) {
  const { active, key, data } = useAccount();
  const [targetId, setTargetId] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const targets = data?.profiles.filter(profile => profile.role === 'owner' && profile.id !== active) ?? [];

  return (
    <details className="learn-profiles learn-card">
      <summary className="font-semibold">Assign and share</summary>
      <p>Assign a copy to another learner and make it their active pathway. Each learner keeps their own progress.</p>
      {targets.length > 0 ? (
        <form onSubmit={async event => {
          event.preventDefault();
          const target = targets.find(profile => profile.id === targetId);
          if (!target || busy) return;
          setBusy(true);
          setError('');
          setMessage('');
          try {
            await assignPathway(pathway, target.id);
            setMessage(`Assigned to ${target.name}.`);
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
              <select required value={targetId} onChange={event => setTargetId(event.target.value)}>
                <option value="">Choose a learner</option>
                {targets.map(profile => <option key={profile.id} value={profile.id}>{profile.name}</option>)}
              </select>
            </label>
            <button disabled={!targetId}>Assign pathway</button>
          </fieldset>
        </form>
      ) : <p>Add a learner in <Link to="/profiles">Learner profiles</Link> to assign a copy.</p>}
      {message && <p role="status">{message}</p>}
      {error && <p role="alert">{error}</p>}
      {key === device ? (
        <p>To share with a teacher, sign in and copy the device learner into your account from <Link to="/profiles">Learner profiles</Link>.</p>
      ) : (
        <p>Teachers with access to this learner can open their pathways. Manage teacher access in <Link to="/profiles">Learner profiles</Link>.</p>
      )}
    </details>
  );
}
