import { createHash, randomBytes } from 'node:crypto';
import { mkdirSync } from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import express, { type Request, type Response } from 'express';
import { builtInPathwayId, pathwayUuid, readPathway } from './pathwayData.js';

const month = 30 * 86400_000;
const uuid = pathwayUuid;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const digest = (value: string) => createHash('sha256').update(value).digest('hex');
const cookie = (req: Request, name: string) =>
  req.headers.cookie?.split(/;\s*/).find(x => x.startsWith(name + '='))?.slice(name.length + 1) || '';

function validOperation(op: Record<string, unknown> | null) {
  if (!op || typeof op.id !== 'string' || !uuid.test(op.id) ||
      typeof op.profile !== 'string' || !uuid.test(op.profile)) return false;
  switch (op.kind) {
    case 'create':
    case 'rename':
      return typeof op.name === 'string' && !!op.name.trim() && op.name.length <= 60;
    case 'complete':
    case 'favorite':
      return typeof op.value === 'boolean' && typeof op.item === 'string' && !!op.item && op.item.length <= 180;
    case 'pathway-save':
      return (op.activate === undefined || op.activate === true) && !!readPathway(op.pathway);
    case 'pathway-remove':
      return typeof op.pathwayId === 'string' && uuid.test(op.pathwayId);
    case 'pathway-active':
      return op.pathwayId === null || (typeof op.pathwayId === 'string' && op.pathwayId.length <= 80 &&
        (builtInPathwayId.test(op.pathwayId) || uuid.test(op.pathwayId)));
    default:
      return false;
  }
}

export function accountRoutes(filename: string, origin: string, broker = 'https://auth.kbs-cloud.com') {
  if (filename !== ':memory:') mkdirSync(path.dirname(filename), { recursive: true });
  const db = new DatabaseSync(filename);
  db.exec(`
    PRAGMA journal_mode=WAL;
    PRAGMA foreign_keys=ON;
    PRAGMA busy_timeout=5000;
    CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY, email TEXT NOT NULL, expires INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS states (state TEXT PRIMARY KEY, expires INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS profiles (id TEXT PRIMARY KEY, owner TEXT NOT NULL, name TEXT NOT NULL);
    CREATE INDEX IF NOT EXISTS profiles_owner ON profiles(owner);
    CREATE TABLE IF NOT EXISTS grants (profile TEXT REFERENCES profiles(id), email TEXT, role TEXT, access TEXT, PRIMARY KEY(profile,email));
    CREATE INDEX IF NOT EXISTS grants_email ON grants(email);
    CREATE TABLE IF NOT EXISTS marks (profile TEXT REFERENCES profiles(id), kind TEXT, item TEXT, PRIMARY KEY(profile,kind,item));
    CREATE TABLE IF NOT EXISTS pathways (
      profile TEXT REFERENCES profiles(id), id TEXT, definition TEXT NOT NULL, PRIMARY KEY(profile,id)
    );
    CREATE TABLE IF NOT EXISTS active_pathways (
      profile TEXT PRIMARY KEY REFERENCES profiles(id), pathway TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS receipts (email TEXT, op TEXT, PRIMARY KEY(email,op));
  `);
  const router = express.Router();
  const secure = new URL(origin).protocol === 'https:';
  const options = { path: '/', httpOnly: true, secure, sameSite: 'lax' as const };
  const sessionName = secure ? '__Host-kbs_learn' : 'kbs_learn';
  const stateName = sessionName + '_state';
  const identity = (req: Request) => db.prepare('SELECT email FROM sessions WHERE token=? AND expires>?')
    .get(digest(cookie(req, sessionName)), Date.now())?.email as string | undefined;

  router.use((_req, res, next) => { res.set('Cache-Control', 'no-store'); next(); });
  router.get('/auth/login', (req, res) => {
    const state = randomBytes(32).toString('base64url');
    db.prepare('DELETE FROM states WHERE expires<=?').run(Date.now());
    db.prepare('DELETE FROM sessions WHERE expires<=?').run(Date.now());
    db.prepare('INSERT INTO states VALUES (?,?)').run(digest(state), Date.now() + 600_000);
    res.cookie(stateName, state, { ...options, maxAge: 600_000 });
    const url = new URL('/api/auth/authorize', broker);
    const params = new URLSearchParams({
      client_id: 'kbs-learn',
      redirect_uri: origin + '/api/auth/callback',
      state,
    });
    const prompt = typeof req.query.prompt === 'string' ? req.query.prompt : '';
    if (prompt === 'select_account' || prompt === 'login' || prompt === 'none') {
      params.set('prompt', prompt);
    }
    const loginHint = typeof req.query.login_hint === 'string' ? req.query.login_hint.trim() : '';
    if (loginHint && loginHint.length <= 254) {
      params.set('login_hint', loginHint);
    }
    const currentEmail = typeof req.query.current_email === 'string' ? req.query.current_email.trim() : '';
    if (currentEmail && currentEmail.length <= 254) {
      params.set('current_email', currentEmail);
    }
    url.search = params.toString();
    res.redirect(url.href);
  });
  router.get('/auth/callback', async (req, res) => {
    res.set('Referrer-Policy', 'no-referrer');
    const { code, state } = req.query;
    const fail = () => res.redirect('/profiles?signin=failed');
    if (typeof state !== 'string' || !state || state !== cookie(req, stateName)) return fail();
    res.clearCookie(stateName, options);
    if (!db.prepare('DELETE FROM states WHERE state=? AND expires>?').run(digest(state), Date.now()).changes ||
        typeof code !== 'string' || !code) return fail();
    try {
      const exchange = await fetch(new URL('/api/auth/token', broker), {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ client_id: 'kbs-learn', code }), signal: AbortSignal.timeout(12_000),
        redirect: 'error',
      });
      if (!exchange.ok) return fail();
      const result = await exchange.json();
      const email = result.user?.email?.trim().toLowerCase();
      if (result.success !== true || typeof email !== 'string' || !emailPattern.test(email)) return fail();
      const existingToken = cookie(req, sessionName);
      if (existingToken) {
        db.prepare('DELETE FROM sessions WHERE token=?').run(digest(existingToken));
      }
      const token = randomBytes(32).toString('base64url');
      db.prepare('INSERT OR REPLACE INTO sessions VALUES (?,?,?)').run(digest(token), email, Date.now() + month);
      res.cookie(sessionName, token, { ...options, maxAge: month }).redirect('/profiles');
    } catch { fail(); }
  });
  router.get('/auth/status', (req, res) => { res.json({ email: identity(req) || null }); });
  router.use(express.json({ limit: '128kb' }));
  router.use((req, res, next) => {
    if (req.method !== 'POST') return next();
    if (req.get('X-KBS-Learn') !== '1' || !req.is('application/json') ||
        (req.get('Origin') && req.get('Origin') !== origin)) {
      res.sendStatus(403); return;
    }
    next();
  });
  function account(req: Request, res: Response) {
    const email = identity(req);
    if (!email || req.body?.account !== email) { res.sendStatus(401); return; }
    return email;
  }
  router.post('/auth/logout', (req, res) => {
    if (!account(req, res)) return;
    db.prepare('DELETE FROM sessions WHERE token=?').run(digest(cookie(req, sessionName)));
    res.clearCookie(sessionName, options).json({ ok: true });
  });
  const access = db.prepare(`SELECT p.owner, g.access FROM profiles p LEFT JOIN grants g
    ON g.profile=p.id AND g.email=? WHERE p.id=?`);
  function snapshot(email: string) {
    const profiles = db.prepare(`SELECT p.id, p.name, CASE WHEN p.owner=? THEN 'owner' ELSE g.role END role,
      CASE WHEN p.owner=? THEN 'write' ELSE g.access END access FROM profiles p LEFT JOIN grants g
      ON g.profile=p.id AND g.email=? WHERE p.owner=? OR g.email IS NOT NULL ORDER BY p.rowid`).all(email,email,email,email);
    return profiles.map(p => {
      const marks = db.prepare('SELECT kind,item FROM marks WHERE profile=?').all(p.id);
      return { ...p, completedIds: marks.filter(m => m.kind === 'complete').map(m => m.item),
        favoriteIds: marks.filter(m => m.kind === 'favorite').map(m => m.item),
        pathways: db.prepare('SELECT definition FROM pathways WHERE profile=? ORDER BY rowid').all(p.id)
          .map(row => JSON.parse(String(row.definition))),
        activePathwayId: db.prepare('SELECT pathway FROM active_pathways WHERE profile=?').get(p.id)?.pathway ?? null,
        grants: p.role === 'owner' ? db.prepare('SELECT email,role,access FROM grants WHERE profile=? ORDER BY email').all(p.id) : [] };
    });
  }
  const setActive = db.prepare(`INSERT INTO active_pathways VALUES (?,?)
    ON CONFLICT(profile) DO UPDATE SET pathway=excluded.pathway`);
  router.post('/profiles/sync', (req, res) => {
    const email = account(req, res);
    if (!email) return;
    const ops = req.body.ops;
    if (!Array.isArray(ops) || ops.length > 128 || !ops.every(validOperation)) { res.sendStatus(400); return; }
    const denied: string[] = [];
    db.exec('BEGIN IMMEDIATE');
    try {
      for (const op of ops) {
        if (db.prepare('SELECT 1 FROM receipts WHERE email=? AND op=?').get(email,op.id)) continue;
        const entry: { owner?: unknown; access?: unknown } | undefined = access.get(email,op.profile);
        if (op.kind === 'create' && !entry) {
          db.prepare('INSERT INTO profiles VALUES (?,?,?)').run(op.profile,email,op.name.trim());
        } else if (op.kind === 'rename' && entry?.owner === email) {
          db.prepare('UPDATE profiles SET name=? WHERE id=?').run(op.name.trim(),op.profile);
        } else if (op.kind.startsWith('pathway-')) {
          if (entry?.owner !== email) { denied.push(op.id); continue; }
          if (op.kind === 'pathway-save') {
            const pathway = readPathway(op.pathway)!;
            db.prepare(`INSERT INTO pathways VALUES (?,?,?)
              ON CONFLICT(profile,id) DO UPDATE SET definition=excluded.definition`)
              .run(op.profile, pathway.id, JSON.stringify(pathway));
            if (op.activate) setActive.run(op.profile, pathway.id);
          } else if (op.kind === 'pathway-remove') {
            db.prepare('DELETE FROM pathways WHERE profile=? AND id=?').run(op.profile, op.pathwayId);
            db.prepare('DELETE FROM active_pathways WHERE profile=? AND pathway=?').run(op.profile, op.pathwayId);
          } else if (op.pathwayId === null) {
            db.prepare('DELETE FROM active_pathways WHERE profile=?').run(op.profile);
          } else if ((!uuid.test(op.pathwayId) && builtInPathwayId.test(op.pathwayId)) ||
              db.prepare('SELECT 1 FROM pathways WHERE profile=? AND id=?').get(op.profile, op.pathwayId)) {
            setActive.run(op.profile, op.pathwayId);
          } else {
            denied.push(op.id);
            continue;
          }
        } else if (op.kind === 'create' || op.kind === 'rename' || !entry || (entry.owner !== email && entry.access !== 'write')) {
          denied.push(op.id); continue;
        } else if (op.value) {
          db.prepare('INSERT OR IGNORE INTO marks VALUES (?,?,?)').run(op.profile,op.kind,op.item);
        } else {
          db.prepare('DELETE FROM marks WHERE profile=? AND kind=? AND item=?').run(op.profile,op.kind,op.item);
        }
        db.prepare('INSERT INTO receipts VALUES (?,?)').run(email,op.id);
      }
      const profiles = snapshot(email);
      db.exec('COMMIT');
      res.json({ profiles, denied });
    } catch (error) { db.exec('ROLLBACK'); throw error; }
  });
  router.post('/profiles/access', (req, res) => {
    const email = account(req,res);
    if (!email) return;
    const { profile, role, access: permission } = req.body;
    const target = typeof req.body.email === 'string' ? req.body.email.trim().toLowerCase() : '';
    if (typeof profile !== 'string' || !uuid.test(profile) || !emailPattern.test(target) || target.length > 254 ||
        target === email || !['remove','read','write'].includes(permission) ||
        !['teacher','student'].includes(role)) { res.sendStatus(400); return; }
    if (access.get(email,profile)?.owner !== email) { res.sendStatus(403); return; }
    if (permission === 'remove') db.prepare('DELETE FROM grants WHERE profile=? AND email=?').run(profile,target);
    else db.prepare('INSERT INTO grants VALUES (?,?,?,?) ON CONFLICT(profile,email) DO UPDATE SET role=excluded.role,access=excluded.access')
      .run(profile,target,role,permission);
    res.json({ ok: true });
  });
  return router;
}
