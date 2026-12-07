import { useSyncExternalStore } from 'react';
import type { SpellingPack } from '../types/curriculum';
import { readPracticeSet, type PathwayPracticeSet } from '../types/pathways';
import { useAccount } from './account';

export type PracticeSet = PathwayPracticeSet;

export const MAX_PRACTICE_WORDS = 20;
export const PRACTICE_WORD = /^[a-z]{2,16}$/i;
export const PRACTICE_SET_TITLE_LENGTH = 80;

const emptySets: PracticeSet[] = [];
const cache = new Map<string, { raw: string; sets: PracticeSet[] }>();
const changes = new EventTarget();

function readSets(key: string): PracticeSet[] {
  if (!key) return emptySets;
  try {
    const entries: string[] = [];
    for (let index = 0; index < localStorage.length; index++) {
      const entryKey = localStorage.key(index);
      if (!entryKey?.startsWith(key)) continue;
      const entry = localStorage.getItem(entryKey);
      if (entry !== null) entries.push(entry);
    }
    const raw = JSON.stringify(entries);
    const previous = cache.get(key);
    if (previous?.raw === raw) return previous.sets;
    const sets = entries.flatMap((entry) => {
      try { return readPracticeSet(JSON.parse(entry)) ?? []; } catch { return []; }
    });
    cache.set(key, { raw, sets });
    return sets;
  } catch {
    return emptySets;
  }
}

function subscribe(callback: () => void) {
  changes.addEventListener('change', callback);
  window.addEventListener('storage', callback);
  return () => {
    changes.removeEventListener('change', callback);
    window.removeEventListener('storage', callback);
  };
}

export function usePracticeSets() {
  const account = useAccount();
  const learner = account.data?.profiles.find(({ id }) => id === account.active);
  const storageKey = learner ? `kbs-learn-practice-sets:${account.key}:${learner.id}:` : '';
  const sets = useSyncExternalStore(subscribe, () => readSets(storageKey), () => emptySets);
  const writable = learner?.access === 'write';

  function saveSet(set: PracticeSet) {
    if (!storageKey || !writable) throw new Error('Select a learner you can edit to save a practice set.');
    const validated = readPracticeSet(set);
    if (!validated) throw new Error('Add a title and a valid word list.');
    localStorage.setItem(storageKey + validated.id, JSON.stringify(validated));
    changes.dispatchEvent(new Event('change'));
  }

  return { sets, saveSet, writable, learner };
}

export function toSpellingPack(set: PracticeSet): SpellingPack {
  return {
    ...set,
    category: 'Saved Practice',
    description: 'Unscramble words from this saved list.',
    words: set.words.map((word) => ({
      word,
      hint: `The first letter is ${word[0].toUpperCase()}.`,
      sentence: '',
    })),
  };
}
