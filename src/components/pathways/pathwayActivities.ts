import { useMemo } from 'react';
import { getActivities } from '../../data/activityCatalog';
import { MINI_PATHWAYS } from '../../data/miniPathways';
import { usePracticeSets } from '../../profiles/practiceSets';
import { getAssignedPracticeSets, type Profile } from '../../profiles/storage';
import type { CustomPathway } from '../../types/pathways';

export function customPathwayPath(pathwayId: string) {
  return `/pathways/custom/${pathwayId}`;
}

export function findActivePathway(learner?: Profile) {
  const id = learner?.activePathwayId;
  return learner?.pathways?.find(pathway => pathway.id === id) ??
    MINI_PATHWAYS.find(pathway => pathway.id === id);
}

export function usePathwayActivities(learner: Profile | undefined, pathway?: CustomPathway, editing = false) {
  const { sets: localSets } = usePracticeSets();
  return useMemo(() => {
    const setsById = new Map(getAssignedPracticeSets(learner).map(set => [set.id, set]));
    const pathwaySets = pathway?.practiceSets ?? [];
    const orderedSets = editing ? [...pathwaySets, ...localSets] : [...localSets, ...pathwaySets];
    for (const set of orderedSets) setsById.set(set.id, set);
    const sets = Array.from(setsById.values());
    const activities = getActivities(sets);
    const activitiesById = new Map(activities.map(activity => [activity.id, activity]));
    return { activities, activitiesById, sets };
  }, [learner, localSets, pathway, editing]);
}
