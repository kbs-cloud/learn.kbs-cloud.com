import type { Profile } from '../profiles/storage';

export function activityReturn(state: unknown, learner?: Profile) {
  if (!state || typeof state !== 'object') return undefined;

  if ('customPathwayId' in state) {
    const pathway = learner?.pathways?.find(({ id }) => id === state.customPathwayId);
    if (pathway) return { to: `/pathways/custom/${pathway.id}`, label: `Back to ${pathway.title}` };
  }

  if ('activityFinderSearch' in state) {
    const search = state.activityFinderSearch;
    if (typeof search === 'string' && (!search || search.startsWith('?'))) {
      return { to: { pathname: '/activities', search }, label: 'Back to activity results' };
    }
  }

  if (learner && 'fromLearnerProfile' in state && state.fromLearnerProfile === learner.id) {
    return { to: '/profiles', label: 'Back to learner profile' };
  }
}
