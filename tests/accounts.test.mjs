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
