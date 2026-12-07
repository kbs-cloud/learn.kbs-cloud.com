import { mark, report, useAccount } from '../profiles/account';

export function useProgress() {
  const { key, data, active } = useAccount();
  const p = data?.profiles.find(profile => profile.id === active);
  const completedIds = p?.completedIds || [];
  const favoriteIds = p?.favoriteIds || [];
  return {
    completedIds, favoriteIds, activeLearner: !!p, writable: p?.access === 'write',
    isCompleted: (id: string) => completedIds.includes(id),
    isFavorite: (id: string) => favoriteIds.includes(id),
    toggleFavorite: (id: string) => void mark(key,active,'favorite',id).catch(report),
    toggleComplete: (id: string) => void mark(key,active,'complete',id).catch(report),
    markComplete: (id: string) => {
      if (p?.access === 'write') void mark(key,active,'complete',id,true).catch(report);
    },
  };
}
