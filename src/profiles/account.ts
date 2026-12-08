import { apply, device, edit, forgetSynced, pinHash, record, temporary,
  type Change, type CustomPathway, type Grant, type Mark, type Workspace } from './storage';
import { readPathway } from '../../server/pathwayData';
import { MINI_PATHWAY_IDS } from '../types/pathways';
import { useSyncExternalStore } from 'react';

const remembered = 'kbs.learn.account';
const selection = 'kbs.learn.selection.';
const preferred = 'kbs.learn.preferred.';
const AUTH_SERVER_URL = 'https://auth.kbs-cloud.com';
const SIGNED_OUT_KEY = 'kbs_sso_signed_out_kbs-learn';

export interface SSOAccount {
  email: string;
  displayName: string | null;
  isGoogleLinked: boolean;
  hasPassword: boolean;
  signedIn: boolean;
}

export interface SSOAccountsResponse {
  activeEmail: string | null;
  accounts: SSOAccount[];
}

export function markLocalSignOut(): void {
  localSet(SIGNED_OUT_KEY, '1');
}

export function clearLocalSignOut(): void {
  try { localStorage.removeItem(SIGNED_OUT_KEY); } catch { /* Storage can be disabled. */ }
}

export function wasLocallySignedOut(): boolean {
  return localGet(SIGNED_OUT_KEY) === '1';
}

export async function fetchSSOAccounts(): Promise<SSOAccountsResponse> {
  try {
    const res = await fetch(`${AUTH_SERVER_URL}/api/auth/accounts`, {
      credentials: 'include',
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return { activeEmail: null, accounts: [] };
    const data = await res.json();
    return {
      activeEmail: typeof data.activeEmail === 'string' ? data.activeEmail : null,
      accounts: Array.isArray(data.accounts) ? data.accounts : [],
    };
  } catch {
    return { activeEmail: null, accounts: [] };
  }
}

export function loginWithKBS(opts: {
  prompt?: 'select_account' | 'login' | 'none';
  loginHint?: string;
  currentEmail?: string;
} = {}): void {
  const effectivePrompt = opts.prompt || (wasLocallySignedOut() ? 'select_account' : undefined);
  clearLocalSignOut();
  const qs = new URLSearchParams();
  if (effectivePrompt) qs.set('prompt', effectivePrompt);
  if (opts.loginHint) qs.set('login_hint', opts.loginHint);
  if (opts.currentEmail) qs.set('current_email', opts.currentEmail);
  const query = qs.toString();
  window.location.href = query ? `/api/auth/login?${query}` : '/api/auth/login';
}

export function signOutAllAccounts(redirectUri = `${window.location.origin}/profiles`): void {
  window.location.href = `${AUTH_SERVER_URL}/api/auth/logout?redirect_uri=${encodeURIComponent(redirectUri)}`;
}
function localGet(key: string, tab = false) {
  try { return (tab ? sessionStorage : localStorage).getItem(key); } catch { return null; }
}
function localSet(key: string, value: string, tab = false) {
  try { (tab ? sessionStorage : localStorage).setItem(key,value); } catch { /* Storage can be disabled. */ }
}
let state = {
  key: device, data: null as Workspace | null, active: '', message: '', status: 'Saved on this device',
};
const listeners = new Set<() => void>();
const channel = typeof BroadcastChannel === 'undefined' ? null : new BroadcastChannel('kbs-learn-updates');
function update(patch: Partial<typeof state>) {
  state = { ...state, ...patch };
  listeners.forEach(fn => fn());
}
export const useAccount = () => useSyncExternalStore(fn => {
  listeners.add(fn); return () => { listeners.delete(fn); };
}, () => state);
export const notice = (message: string) => update({ message });
export const report = (err: unknown) => notice(err instanceof Error ? err.message : 'Could not save changes. Please try again.');
let scope = 0;
async function load(key: string) {
  const version = ++scope;
  update({ key, data: null, active: '', message: '', status: key === device ? 'Saved on this device' : 'Checking for updates…' });
  const data = await edit(key);
  if (version !== scope) return;
  const saved = localGet(selection + key,true);
  const candidate = saved ?? localGet(preferred + key) ?? (key === device ? data.profiles[0]?.id : '');
  const active = candidate && data.profiles.some(p => p.id === candidate) && !data.pins[candidate] ? candidate : '';
  update({ data, active });
}
function present(key: string, data: Workspace) {
  if (state.key !== key) return;
  const active = data.profiles.some(p => p.id === state.active) ? state.active : '';
  update({ data, active });
}
async function mutate(key: string, change: (data: Workspace) => void) {
  const data = await edit(key,change);
  present(key,data);
  channel?.postMessage({ key });
  return data;
}
class SessionChanged extends Error {}
async function post(path: string, account: string, body: object = {}) {
  const res = await fetch('/api/' + path, {
    method: 'POST', headers: { 'Content-Type': 'application/json', 'X-KBS-Learn': '1' },
    body: JSON.stringify({ ...body, account }), signal: AbortSignal.timeout(12_000),
  });
  if (res.status === 401) throw new SessionChanged('Sign in again to sync your saved work.');
  if (!res.ok) throw new Error(res.status === 403 ? 'Your account does not have permission for this change.' : 'Could not save to your account. Please try again.');
  return res.json();
}
let identityRequest: Promise<void> | null = null;
async function checkIdentity() {
  let key = localGet(remembered) || device;
  const previous = key;
  const deviceLoad = key === device && !state.data
    ? load(device).catch(error => { if (version === scope) report(error); })
    : undefined;
  const version = scope;
  let connected = false;
  try {
    const res = await fetch('/api/auth/status', { cache: 'no-store', signal: AbortSignal.timeout(5000) });
    if (res.ok) {
      const result = await res.json();
      if (typeof result.email === 'string' || result.email === null) {
        key = result.email || device;
        connected = true;
      }
    }
  } catch { /* Previously selected accounts can keep working offline. */ }
  if (version !== scope) return;
  if (connected) localSet(remembered,key);
  if (key === device && deviceLoad) {
    await deviceLoad;
  } else if (!state.data || state.key !== key) {
    await load(key);
  }
  if (state.key !== key) return;
  if (connected && previous !== device && key === device) notice('Sign in again to reopen your account profiles and sync saved work.');
  if (connected && key !== device) await sync();
  if (!connected && key !== device) update({ status: 'Offline · changes stay on this device until sync' });
}
export function refresh() {
  return identityRequest ??= checkIdentity().finally(() => { identityRequest = null; });
}
let syncing: Promise<void> | null = null;
let again = false;
function syncBatch(pending: Change[]) {
  const batch: Change[] = [];
  const encoder = new TextEncoder();
  let bytes = 0;
  for (const op of pending.slice(0, 128)) {
    const size = encoder.encode(JSON.stringify(op)).length + 1;
    if (batch.length && bytes + size > 120_000) break;
    bytes += size;
    batch.push(op);
  }
  return batch;
}
async function exchange(key: string) {
  do {
    again = false;
    const local = await edit(key);
    const ops = syncBatch(local.pending);
    const { profiles, denied } = await post('profiles/sync',key,{ ops });
    if (state.key !== key) return;
    const sent = new Set(ops.map(op => op.id));
    const data = await mutate(key, current => {
      current.pending = current.pending.filter(op => !sent.has(op.id));
      current.profiles = profiles;
      current.pending.forEach(op => apply(current.profiles,op));
    });
    if (denied.length) notice('Access changed. Your account could not save some edits to a shared profile.');
    if (data.pending.length) again = true;
  } while (again && key === state.key);
  if (state.key === key) update({ status: 'Synced with KBS Cloud' });
}
export function sync(): Promise<void> {
  const key = state.key;
  if (key === device || !state.data) return Promise.resolve();
  if (syncing) { again = true; return syncing; }
  update({ status: 'Syncing…' });
  const work = async () => {
    if (navigator.locks) await navigator.locks.request('kbs-learn-sync-' + key, () => exchange(key));
    else await exchange(key);
  };
  syncing = work().catch(async err => {
    if (state.key !== key) return;
    if (err instanceof SessionChanged) {
      localSet(remembered,device);
      await load(device);
      notice('Your session changed. Sign in again to sync any saved account work.');
    } else update({ status: 'Sync paused · changes are saved on this device' });
  }).finally(() => { syncing = null; });
  return syncing;
}
export function startAccounts() {
  void refresh().catch(report);
  const refreshNow = () => { void refresh().catch(report); };
  const offline = () => { if (state.key !== device) update({ status: 'Offline · changes stay on this device until sync' }); };
  const storage = (e: StorageEvent) => { if (e.key === remembered) refreshNow(); };
  const receive = async (event: MessageEvent) => {
    const key = state.key;
    if (event.data.key === key) present(key,await edit(key));
    if (event.data.lock && event.data.lock === state.active && event.data.key === key) lock();
  };
  channel?.addEventListener('message',receive);
  window.addEventListener('online',refreshNow);
  window.addEventListener('offline',offline);
  window.addEventListener('focus',refreshNow);
  window.addEventListener('storage',storage);
  const timer = setInterval(() => { if (document.visibilityState === 'visible' && navigator.onLine) refreshNow(); },60_000);
  return () => {
    channel?.removeEventListener('message',receive);
    window.removeEventListener('online',refreshNow);
    window.removeEventListener('offline',offline);
    window.removeEventListener('focus',refreshNow);
    window.removeEventListener('storage',storage);
    clearInterval(timer);
  };
}
export function browseWithoutSaving() {
  localSet(selection + state.key,'',true);
  update({ active: '' });
}
export function lock() {
  localSet(preferred + state.key,'');
  browseWithoutSaving();
}
export function isPreferredLearner() {
  return !!state.active && localGet(preferred + state.key) === state.active;
}
export function rememberLearner(remember: boolean) {
  if (!state.active || state.data?.pins[state.active]) return;
  localSet(preferred + state.key,remember ? state.active : '');
  update({});
}
export async function selectProfile(id: string, pin: string) {
  const key = state.key;
  const data = await edit(key);
  if (!data.profiles.some(p => p.id === id)) throw new Error('This profile is no longer available.');
  const check = data.pins[id];
  if (check && await pinHash(pin,check.salt) !== check.hash) throw new Error('That PIN did not match.');
  if (state.key !== key) return;
  localSet(selection + key,id,true);
  update({ active: id, message: '' });
}
export async function setPin(value: string, current: string) {
  const { key, active } = state;
  if (!active || (value && !/^\d{4,8}$/.test(value))) throw new Error('Choose a 4–8 digit PIN.');
  const before = (await edit(key)).pins[active];
  if (before && await pinHash(current,before.salt) !== before.hash) throw new Error('The current PIN did not match.');
  const salt = crypto.randomUUID();
  const next = value ? { salt, hash: await pinHash(value,salt) } : null;
  await mutate(key, data => {
    if (data.pins[active]?.hash !== before?.hash) throw new Error('The PIN changed. Try again.');
    if (next) data.pins[active] = next; else delete data.pins[active];
  });
  if (next && localGet(preferred + key) === active) localSet(preferred + key,'');
  channel?.postMessage({ key, lock: active });
}
export async function createProfile(name: string) {
  const key = state.key;
  name = name.trim();
  if (!name || name.length > 60) throw new Error('Enter a learner name of up to 60 characters.');
  const id = crypto.randomUUID();
  await mutate(key,data => record(data,key,{ id: crypto.randomUUID(), profile: id, kind: 'create', name }));
  if (key !== state.key) return;
  await selectProfile(id,'');
  void sync();
}
export async function renameProfile(name: string) {
  const { key, active } = state;
  name = name.trim();
  if (!name || name.length > 60) throw new Error('Enter a learner name of up to 60 characters.');
  await mutate(key, data => {
    if (data.profiles.find(p => p.id === active)?.role !== 'owner') throw new Error('Only the owner can rename this profile.');
    record(data,key,{ id: crypto.randomUUID(), profile: active, kind: 'rename', name });
  });
  void sync();
}
export async function mark(key: string, active: string, kind: Mark, item: string, complete?: true) {
  if (key !== state.key || active !== state.active) return;
  await mutate(key,data => {
    const profile = data.profiles.find(p => p.id === active);
    if (profile?.access !== 'write') throw new Error('Choose a writable profile to record progress.');
    const items = kind === 'complete' ? profile.completedIds : profile.favoriteIds;
    if (complete && items.includes(item)) return;
    record(data,key,{ id: crypto.randomUUID(), profile: active, kind, item, value: complete || !items.includes(item) });
  });
  void sync();
}
async function managePathways(updatePathways: (data: Workspace, key: string, active: string) => void) {
  const { key, active } = state;
  await mutate(key, data => {
    if (state.key !== key || state.active !== active || data.profiles.find(p => p.id === active)?.role !== 'owner') {
      throw new Error('Open a learner you own to manage pathways.');
    }
    updatePathways(data, key, active);
  });
  void sync();
}
export async function savePathway(pathway: CustomPathway, { activate = false } = {}) {
  const validated = readPathway(pathway);
  if (!validated) throw new Error('Enter a pathway title and choose 1 to 24 different activities.');
  await managePathways((data, key, active) => {
    record(data, key, {
      id: crypto.randomUUID(), profile: active, kind: 'pathway-save', pathway: validated,
      activate: activate ? true : undefined,
    });
  });
}
export async function removePathway(pathwayId: string) {
  await managePathways((data, key, active) => {
    if (!data.profiles.find(p => p.id === active)?.pathways?.some(plan => plan.id === pathwayId)) return;
    record(data, key, { id: crypto.randomUUID(), profile: active, kind: 'pathway-remove', pathwayId });
  });
}
export async function setActivePathway(pathwayId: string | null) {
  await managePathways((data, key, active) => {
    const profile = data.profiles.find(p => p.id === active);
    if (pathwayId !== null && !Object.values(MINI_PATHWAY_IDS).some(id => id === pathwayId) &&
        !profile?.pathways?.some(plan => plan.id === pathwayId)) {
      throw new Error('This pathway is no longer available for the selected learner.');
    }
    record(data, key, { id: crypto.randomUUID(), profile: active, kind: 'pathway-active', pathwayId });
  });
}
export async function assignPathway(pathway: CustomPathway, targetProfileId: string) {
  await managePathways((data, key, active) => {
    const source = data.profiles.find(p => p.id === active)?.pathways?.find(plan => plan.id === pathway.id);
    if (!source) throw new Error('Save the pathway before assigning it to another learner.');
    if (active === targetProfileId || !data.profiles.some(p => p.id === targetProfileId && p.role === 'owner')) {
      throw new Error('Choose another learner you own.');
    }
    record(data, key, { id: crypto.randomUUID(), profile: targetProfileId, kind: 'pathway-save',
      pathway: { ...source, id: crypto.randomUUID() }, activate: true });
  });
}
export async function importProfile(source: string, pin: string) {
  const key = state.key;
  if (key === device) return;
  const local = await edit(device);
  const profile = local.profiles.find(p => p.id === source);
  if (!profile) throw new Error('Device profile unavailable.');
  const check = local.pins[source];
  if (check && await pinHash(pin,check.salt) !== check.hash) throw new Error('Enter the device profile PIN to copy it.');
  // Repeat imports from this device resolve to the same learner after sign-out clears its cache.
  const hash = await crypto.subtle.digest('SHA-256',new TextEncoder().encode(key + '/' + source));
  const hex = Array.from(new Uint8Array(hash), b => b.toString(16).padStart(2,'0')).join('');
  const id = [hex.slice(0,8),hex.slice(8,12),'8' + hex.slice(13,16),'a' + hex.slice(17,20),hex.slice(20,32)].join('-');
  await mutate(key,data => {
    if (data.imported[source]) throw new Error('This profile was already copied.');
    if (data.profiles.some(p => p.id === id)) { data.imported[source] = id; return; }
    record(data,key,{ id: crypto.randomUUID(), profile: id, kind: 'create', name: profile.name });
    for (const kind of ['complete','favorite'] as const) {
      for (const item of kind === 'complete' ? profile.completedIds : profile.favoriteIds) {
        record(data,key,{ id: crypto.randomUUID(), profile: id, kind, item, value: true });
      }
    }
    for (const pathway of profile.pathways ?? []) {
      record(data, key, { id: crypto.randomUUID(), profile: id, kind: 'pathway-save', pathway });
    }
    if (profile.activePathwayId) {
      record(data, key, { id: crypto.randomUUID(), profile: id, kind: 'pathway-active',
        pathwayId: profile.activePathwayId });
    }
    if (check) data.pins[id] = check;
    data.imported[source] = id;
  });
  if (key === state.key) { await selectProfile(id,pin); void sync(); }
}
export async function share(profile: string, grant: Grant, remove = false) {
  const key = state.key;
  await sync();
  await post('profiles/access',key,{ profile, ...grant, access: remove ? 'remove' : grant.access });
  await sync();
}
export async function logout() {
  const key = state.key;
  await sync();
  if (state.key !== key) return;
  if ((await edit(key)).pending.length) throw new Error('Reconnect to sync this device’s pending work before signing out.');
  await post('auth/logout',key);
  markLocalSignOut();
  localSet(preferred + key,'');
  localSet(selection + key,'',true);
  localSet(remembered,device);
  await forgetSynced(key);
  await load(device);
}
export function storageLabel() {
  return temporary ? 'Browser storage is unavailable. Work lasts for this tab.' : state.status;
}
