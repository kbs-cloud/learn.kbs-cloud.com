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
      const fromId = 'activityFinderFromId' in state && typeof state.activityFinderFromId === 'string'
        ? state.activityFinderFromId
        : undefined;
      return { to: { pathname: '/activities', search }, label: 'Back to activity results', state: { focusActivityId: fromId } };
    }
  }

  if (learner && 'fromLearnerProfile' in state && state.fromLearnerProfile === learner.id) {
    const group = 'historyGroup' in state && (state.historyGroup === 'completed' || state.historyGroup === 'favorites')
      ? state.historyGroup
      : undefined;
    const activityId = 'historyActivityId' in state && typeof state.historyActivityId === 'string'
      ? state.historyActivityId
      : undefined;
    return {
      to: '/profiles',
      label: 'Back to learner profile',
      state: { focusLearnerId: learner.id, historyGroup: group, historyActivityId: activityId },
    };
  }
}
