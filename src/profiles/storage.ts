import type { CustomPathway, PathwayPracticeSet } from '../types/pathways';
export type { CustomPathway } from '../types/pathways';

export type Grant = { email: string; role: 'student' | 'teacher'; access: 'read' | 'write' };
export type Profile = {
  id: string; name: string; role: 'owner' | Grant['role']; access: Grant['access'];
  completedIds: string[]; favoriteIds: string[]; grants: Grant[];
  pathways?: CustomPathway[];
  activePathwayId?: string | null;
};
export type Mark = 'complete' | 'favorite';
export type Change = { id: string; profile: string } & (
  { kind: 'create' | 'rename'; name: string } | { kind: Mark; item: string; value: boolean } |
  { kind: 'pathway-save'; pathway: CustomPathway; activate?: true } |
  { kind: 'pathway-remove'; pathwayId: string } |
  { kind: 'pathway-active'; pathwayId: string | null }
);
export type Pin = { salt: string; hash: string };
export type Workspace = {
  profiles: Profile[]; pending: Change[]; pins: Record<string, Pin>; imported: Record<string, string>;
};
export const device = 'device';
export const newProfile = (name: string, id = crypto.randomUUID() as string): Profile =>
  ({ id, name, role: 'owner', access: 'write', completedIds: [], favoriteIds: [], grants: [] });

export function getAssignedPracticeSets(profile?: Profile): PathwayPracticeSet[] {
  const sets = profile?.pathways?.flatMap(pathway => pathway.practiceSets ?? []) ?? [];
  return [...new Map(sets.map(set => [set.id, set])).values()];
}

function initial(key: string): Workspace {
  const data: Workspace = { profiles: [], pending: [], pins: {}, imported: {} };
  if (key === device) {
    const first = newProfile('My learner');
    try {
      const old = JSON.parse(localStorage.getItem('kbs_learn_progress_v1') || '{}');
      for (const field of ['completedIds', 'favoriteIds'] as const) {
        if (Array.isArray(old[field])) first[field] = [...new Set<string>(old[field].filter((v: unknown) => typeof v === 'string'))];
      }
    } catch { /* A fresh device starts with empty progress. */ }
    data.profiles.push(first);
  }
  return data;
}

export function apply(profiles: Profile[], op: Change) {
  const p = profiles.find(p => p.id === op.profile);
  if ('name' in op) {
    if (op.kind === 'create' && !p) profiles.push(newProfile(op.name, op.profile));
    if (op.kind === 'rename' && p?.role === 'owner') p.name = op.name;
  } else if (op.kind === 'pathway-save' && p?.role === 'owner') {
    const pathways = p.pathways ??= [];
    const index = pathways.findIndex(pathway => pathway.id === op.pathway.id);
    if (index === -1) pathways.push(op.pathway);
    else pathways[index] = op.pathway;
    if (op.activate) p.activePathwayId = op.pathway.id;
  } else if (op.kind === 'pathway-remove' && p?.role === 'owner') {
    p.pathways = p.pathways?.filter(pathway => pathway.id !== op.pathwayId);
    if (p.activePathwayId === op.pathwayId) p.activePathwayId = null;
  } else if (op.kind === 'pathway-active' && p?.role === 'owner') {
    p.activePathwayId = op.pathwayId;
  } else if ('item' in op && p?.access === 'write') {
    const key = op.kind === 'complete' ? 'completedIds' : 'favoriteIds';
    p[key] = p[key].filter(item => item !== op.item);
    if (op.value) p[key].push(op.item);
  }
}
export function record(data: Workspace, key: string, op: Change) {
  apply(data.profiles, op);
  if (key !== device) data.pending.push(op);
}

let connection: Promise<IDBDatabase> | undefined;
function open() {
  return connection ??= new Promise((resolve, reject) => {
    const request = indexedDB.open('kbs-learn-profiles', 1);
    request.onupgradeneeded = () => request.result.createObjectStore('workspaces');
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}
const memory = new Map<string, Workspace>();
export let temporary = false;
export async function edit(key: string, change?: (data: Workspace) => void): Promise<Workspace> {
  let db: IDBDatabase;
  try { db = await open(); }
  catch {
    temporary = true;
    const data = structuredClone(memory.get(key) || initial(key));
    change?.(data);
    memory.set(key, data);
    return data;
  }
  return new Promise((resolve,reject) => {
    const tx = db.transaction('workspaces', 'readwrite');
    const store = tx.objectStore('workspaces');
    const request = store.get(key);
    let data: Workspace;
    request.onsuccess = () => {
      data = request.result || initial(key);
      try {
        change?.(data);
        if (change || !request.result) store.put(data,key);
      } catch (error) { tx.abort(); reject(error); }
    };
    tx.oncomplete = () => resolve(data);
    tx.onabort = () => reject(tx.error || new Error('Could not save changes on this device.'));
    tx.onerror = () => reject(tx.error);
  });
}
export async function forgetSynced(key: string) {
  if (temporary) {
    if (!memory.get(key)?.pending.length) memory.delete(key);
    return;
  }
  const db = await open();
  await new Promise<void>((resolve,reject) => {
    const tx = db.transaction('workspaces','readwrite');
    const store = tx.objectStore('workspaces');
    const request = store.get(key);
    // Another tab may have saved offline work while the sign-out request was in flight.
    request.onsuccess = () => { if (!request.result?.pending.length) store.delete(key); };
    tx.oncomplete = () => resolve();
    tx.onabort = () => reject(tx.error);
  });
}
export async function pinHash(value: string, salt: string) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(value), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: new TextEncoder().encode(salt),
    iterations: 150000, hash: 'SHA-256' }, key, 256);
  return Array.from(new Uint8Array(bits), b => b.toString(16).padStart(2,'0')).join('');
}
