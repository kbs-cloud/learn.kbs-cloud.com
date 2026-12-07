import { useState } from 'react';
import { setActivePathway, report, useAccount } from '../../profiles/account';

export function ActivatePathwayButton({ pathwayId }: { pathwayId: string }) {
  const { data, active } = useAccount();
  const [saving, setSaving] = useState(false);
  const learner = data?.profiles.find(profile => profile.id === active);
  if (learner?.role !== 'owner') return null;

  const isActive = learner.activePathwayId === pathwayId;

  async function changeActivePathway() {
    setSaving(true);
    try {
      await setActivePathway(isActive ? null : pathwayId);
    } catch (error) {
      report(error);
    } finally {
      setSaving(false);
    }
  }

  return (
    <button type="button" className="learn-primary no-print" aria-pressed={isActive} disabled={saving}
      onClick={() => void changeActivePathway()}>
      {isActive ? 'Stop following pathway' : 'Set as active pathway'}
    </button>
  );
}
