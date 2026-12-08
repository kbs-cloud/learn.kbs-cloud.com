export function activityFinderReturn(state: unknown) {
  if (!state || typeof state !== 'object' || !('activityFinderSearch' in state)) return undefined;
  const search = state.activityFinderSearch;
  if (typeof search !== 'string' || (search && !search.startsWith('?'))) return undefined;
  return { pathname: '/activities', search };
}
