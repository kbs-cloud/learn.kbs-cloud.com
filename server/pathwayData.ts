export type PathwayPracticeSet = { id: string; title: string; phase: 1 | 2 | 3 | 4 | 5; words: string[] };
export type CustomPathway = { id: string; title: string; steps: string[]; practiceSets?: PathwayPracticeSet[] };

export const pathwayTitleLimit = 80;
export const pathwayStepLimit = 24;
export const pathwayUuid = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i;
export const builtInPathwayId = /^[a-z]+(?:-[a-z]+)*$/;

export function readPracticeSet(value: unknown): PathwayPracticeSet | null {
  if (!value || typeof value !== 'object') return null;
  const { id, title, phase, words } = value as Partial<PathwayPracticeSet>;
  if (typeof id !== 'string' || !pathwayUuid.test(id) || typeof title !== 'string' ||
      !title.trim() || title.length > 80 || !phase || ![1, 2, 3, 4, 5].includes(phase) ||
      !Array.isArray(words) || words.length < 1 || words.length > 20 ||
      words.some(word => typeof word !== 'string' || !/^[a-z]{2,16}$/i.test(word))) return null;
  return { id, title: title.trim(), phase, words: [...words] };
}

export function readPathway(value: unknown): CustomPathway | null {
  if (!value || typeof value !== 'object') return null;
  const { id, title, steps, practiceSets } = value as Partial<CustomPathway>;
  if (typeof id !== 'string' || !pathwayUuid.test(id) || typeof title !== 'string' ||
      !title.trim() || title.length > pathwayTitleLimit || !Array.isArray(steps) ||
      steps.length < 1 || steps.length > pathwayStepLimit ||
      steps.some(step => typeof step !== 'string' || !step.trim() || step.length > 180) ||
      new Set(steps).size !== steps.length) return null;
  const pathway: CustomPathway = { id, title: title.trim(), steps: [...steps] };
  if (practiceSets !== undefined) {
    if (!Array.isArray(practiceSets) || practiceSets.length > steps.length) return null;
    const snapshots = new Map<string, PathwayPracticeSet>();
    for (const value of practiceSets) {
      const set = readPracticeSet(value);
      if (!set || snapshots.has(set.id) || !steps.includes('spelling-' + set.id)) return null;
      snapshots.set(set.id, set);
    }
    pathway.practiceSets = [...snapshots.values()];
  }
  if (steps.some(step => step.startsWith('spelling-') && pathwayUuid.test(step.slice(9)) &&
      !pathway.practiceSets?.some(set => set.id === step.slice(9)))) return null;
  return pathway;
}
