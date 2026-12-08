import assert from 'node:assert/strict';
import { once } from 'node:events';
import { after, before, test } from 'node:test';
import express from 'express';
import { accountRoutes } from '../dist-server/accounts.js';

let appServer, brokerServer, origin;
const parent = 'parent@example.test';
const teacher = 'teacher@example.test';
const student = 'student@example.test';
const profile = crypto.randomUUID();
const sibling = crypto.randomUUID();
const sessions = new Map();

async function listen(app) {
  const server = app.listen(0,'127.0.0.1');
  await once(server,'listening');
  return [server, 'http://127.0.0.1:' + server.address().port];
}
async function signIn(email) {
  const login = await fetch(origin + '/api/auth/login',{ redirect: 'manual' });
  const authorize = new URL(login.headers.get('location'));
  assert.equal(authorize.searchParams.get('client_id'),'kbs-learn');
  const callback = new URL(authorize.searchParams.get('redirect_uri'));
  callback.search = new URLSearchParams({ state: authorize.searchParams.get('state'), code: email });
  const response = await fetch(callback,{ redirect: 'manual',headers: { cookie: login.headers.getSetCookie()[0].split(';')[0] } });
  assert.equal(response.headers.get('location'),'/profiles');
  sessions.set(email,response.headers.getSetCookie().at(-1).split(';')[0]);
}
function post(email, path, body) {
  return fetch(origin + '/api/' + path, { method: 'POST', headers: {
    'Content-Type': 'application/json','X-KBS-Learn': '1', cookie: sessions.get(email), origin,
  },body: JSON.stringify({ account: email,...body }) });
}
async function sync(email,ops = []) {
  const response = await post(email,'profiles/sync',{ ops });
  assert.equal(response.status,200);
  return response.json();
}
const create = (id,name) => ({ id: crypto.randomUUID(), profile: id, kind: 'create', name });
const mark = (kind,item,value) => ({ id: crypto.randomUUID(),profile,kind,item,value });
const grant = (email,role,access) => post(parent,'profiles/access',{ profile,email,role,access });

before(async () => {
  const broker = express();
  broker.use(express.json());
  broker.post('/api/auth/token',(req,res) => {
    assert.equal(req.body.client_id,'kbs-learn');
    res.json({ success: true, user: { email: req.body.code } });
  });
  let brokerOrigin;
  [brokerServer,brokerOrigin] = await listen(broker);
  const app = express();
  [appServer,origin] = await listen(app);
  app.use('/api',accountRoutes(':memory:',origin,brokerOrigin));
  await Promise.all([parent,teacher,student].map(signIn));
});
after(async () => { await Promise.all([appServer, brokerServer].map(s => new Promise(resolve => s.close(resolve)))); });

test('family profiles, device retries, and scoped teacher and student access',async () => {
  const creation = [create(profile,'Ash'),create(sibling,'Jo')];
  assert.equal((await sync(parent,creation)).profiles.length,2);
  assert.equal((await sync(parent,creation)).profiles.length,2);
  assert.deepEqual((await sync(teacher)).profiles,[]);
  const read = mark('complete','book-a',true);
  await sync(parent,[read,mark('favorite','book-b',true)]);
  await sync(parent,[mark('complete','book-a',false)]);
  assert.deepEqual((await sync(parent,[read])).profiles[0].completedIds,[]);
  assert.equal((await grant(teacher,'teacher','read')).status,200);
  let shared = await sync(teacher);
  assert.equal(shared.profiles.length,1);
  assert.equal(shared.profiles[0].access,'read');
  assert.deepEqual(shared.profiles[0].favoriteIds,['book-b']);
  const attempt = mark('complete','quiz-1',true);
  assert.deepEqual((await sync(teacher,[attempt])).denied,[attempt.id]);
  assert.equal((await grant(student,'student','write')).status,200);
  await sync(student,[mark('complete','quiz-1',true)]);
  const family = (await sync(parent)).profiles;
  assert.deepEqual(family[0].completedIds,['quiz-1']);
  assert.deepEqual(family[1].completedIds,[]);
  assert.equal((await post(student,'profiles/access',{ profile,email: teacher,role: 'teacher',access: 'write' })).status,403);
  assert.equal((await grant(student,'student','remove')).status,200);
  shared = await sync(student,[mark('favorite','book-c',true)]);
  assert.equal(shared.denied.length,1);
  assert.deepEqual(shared.profiles,[]);
  assert.equal((await post(teacher,'profiles/sync',{ account: parent, ops: [] })).status,401);
  assert.equal((await post(parent,'auth/logout',{})).status,200);
  assert.equal((await post(parent,'profiles/sync',{ ops: [] })).status,401);
});

test('owners can share pathways with collaborators while each learner keeps separate progress', async () => {
  await signIn(parent);
  const source = crypto.randomUUID();
  const target = crypto.randomUUID();
  const set = { id: crypto.randomUUID(), title: 'Kitchen words', phase: 4, words: ['slice', 'portion'] };
  const step = 'spelling-' + set.id;
  const plan = { id: crypto.randomUUID(), title: 'Kitchen vocabulary', steps: [step], practiceSets: [set] };
  const copy = { ...plan, id: crypto.randomUUID() };
  const op = (profile, kind, fields) => ({ id: crypto.randomUUID(), profile, kind, ...fields });
  const save = op(source, 'pathway-save', { pathway: plan, activate: true });
  const assign = op(target, 'pathway-save', { pathway: copy, activate: true });
  const select = (result, id) => result.profiles.find(learner => learner.id === id);

  const family = await sync(parent, [create(source, 'Ellis'), create(target, 'River'), save, assign]);
  assert.deepEqual(select(family, source).pathways, [plan]);
  assert.deepEqual(select(family, target).pathways, [copy]);
  assert.equal(select(family, target).activePathwayId, copy.id);
  assert.deepEqual(select(await sync(parent, [assign]), target).pathways, [copy]);
  assert.equal((await post(parent, 'profiles/sync', { ops: [
    op(source, 'pathway-save', { pathway: { ...plan, practiceSets: [] } }),
  ] })).status, 400);

  const share = access => post(parent, 'profiles/access', { profile: target, email: teacher, role: 'teacher', access });
  assert.equal((await share('read')).status, 200);
  assert.deepEqual(select(await sync(teacher), target).pathways, [copy]);
  assert.equal(select(await sync(teacher), source), undefined);
  const progress = op(target, 'complete', { item: step, value: true });
  assert.deepEqual((await sync(teacher, [progress])).denied, [progress.id]);
  assert.equal((await share('write')).status, 200);
  const remove = op(target, 'pathway-remove', { pathwayId: copy.id });
  const changeActive = op(target, 'pathway-active', { pathwayId: 'cvc-words' });
  assert.deepEqual((await sync(teacher, [remove, changeActive, progress])).denied, [remove.id, changeActive.id]);
  const completed = await sync(parent);
  assert.deepEqual(select(completed, target).completedIds, [step]);
  assert.deepEqual(select(completed, source).completedIds, []);

  const cleared = select(await sync(parent, [remove]), target);
  assert.deepEqual(cleared.pathways, []);
  assert.equal(cleared.activePathwayId, null);
  assert.equal(select(await sync(parent, [changeActive]), target).activePathwayId, 'cvc-words');
  assert.equal((await share('remove')).status, 200);
  assert.equal(select(await sync(teacher), target), undefined);
});

test('login forwards multi-account parameters and callback replaces existing session', async () => {
  const login = await fetch(
    origin + '/api/auth/login?prompt=select_account&login_hint=teacher@example.test&current_email=parent@example.test',
    { redirect: 'manual' },
  );
  const authorize = new URL(login.headers.get('location'));
  assert.equal(authorize.searchParams.get('client_id'), 'kbs-learn');
  assert.equal(authorize.searchParams.get('prompt'), 'select_account');
  assert.equal(authorize.searchParams.get('login_hint'), 'teacher@example.test');
  assert.equal(authorize.searchParams.get('current_email'), 'parent@example.test');

  const invalidPrompt = await fetch(origin + '/api/auth/login?prompt=invalid', { redirect: 'manual' });
  assert.equal(new URL(invalidPrompt.headers.get('location')).searchParams.has('prompt'), false);

  await signIn(parent);
  const oldSessionCookie = sessions.get(parent);
  const switchLogin = await fetch(origin + '/api/auth/login?prompt=login', { redirect: 'manual' });
  const switchAuth = new URL(switchLogin.headers.get('location'));
  assert.equal(switchAuth.searchParams.get('prompt'), 'login');
  const callback = new URL(switchAuth.searchParams.get('redirect_uri'));
  callback.search = new URLSearchParams({ state: switchAuth.searchParams.get('state'), code: teacher });
  const stateCookie = switchLogin.headers.getSetCookie()[0].split(';')[0];
  const switchResponse = await fetch(callback, {
    redirect: 'manual',
    headers: { cookie: `${oldSessionCookie}; ${stateCookie}` },
  });
  assert.equal(switchResponse.headers.get('location'), '/profiles');
  const newSessionCookie = switchResponse.headers.getSetCookie().at(-1).split(';')[0];
  assert.notEqual(newSessionCookie, oldSessionCookie);

  const oldStatus = await fetch(origin + '/api/auth/status', { headers: { cookie: oldSessionCookie } });
  assert.deepEqual(await oldStatus.json(), { email: null });
  const newStatus = await fetch(origin + '/api/auth/status', { headers: { cookie: newSessionCookie } });
  assert.deepEqual(await newStatus.json(), { email: teacher });
});
