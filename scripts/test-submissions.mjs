/* Exercises every branch of the submissions API against an in-memory store.
   No Netlify, no network. Run: npm run test:api */

import assert from 'node:assert/strict';
import { handle } from '../netlify/functions/submissions.mjs';

function memoryStore() {
  const map = new Map();
  return {
    map,
    async setJSON(key, value, opts = {}) {
      if (opts.onlyIfNew && map.has(key)) return { modified: false };
      map.set(key, JSON.stringify(value));
      return { modified: true };
    },
    async get(key, opts = {}) {
      if (!map.has(key)) return null;
      const raw = map.get(key);
      return opts.type === 'json' ? JSON.parse(raw) : raw;
    },
    async delete(key) { map.delete(key); },
    async list({ prefix = '' } = {}) {
      return { blobs: [...map.keys()].filter((k) => k.startsWith(prefix)).map((key) => ({ key })) };
    }
  };
}

const BASE = 'https://atlas.test/api/submissions';
const post = (body, path = '', headers = {}) =>
  new Request(BASE + path, { method: 'POST', headers, body: JSON.stringify(body) });
const get = (qs = '', headers = {}) => new Request(BASE + qs, { headers });

const valid = {
  name: 'Test Analog Station',
  country: 'Iceland',
  lat: 64.9,
  lon: -18.2,
  env: 'volcanic',
  target: 'Moon',
  siteStatus: 'active',
  url: 'https://example.org/station',
  crew: '4',
  duration: '2 weeks',
  summary: 'A test record.',
  evidence: 'https://example.org/report',
  submittedBy: 'Tester',
  email: 'tester@example.org',
  scores: { isolation: 4, environment: 5, duration: 2, eva: 3, comms: 3, closure: 2, ops: 3, science: 3 }
};

let passed = 0;
async function check(label, fn) {
  await fn();
  passed++;
  console.log('  ok  ' + label);
}

const db = memoryStore();
process.env.ATLAS_ADMIN_TOKEN = 'secret-token-value';
const admin = { 'x-atlas-token': 'secret-token-value' };

console.log('submissions API');

let createdId;

await check('POST stores a pending record', async () => {
  const res = await handle(post(valid), db);
  assert.equal(res.status, 201);
  const body = await res.json();
  assert.equal(body.ok, true);
  assert.equal(body.review, 'pending');
  assert.match(body.id, /^[0-9]{14}-[a-z0-9]{6}$/);
  createdId = body.id;
  assert.ok(db.map.has(`pending/${createdId}`));
});

await check('stored record drops nothing and clamps scores', async () => {
  const row = JSON.parse(db.map.get(`pending/${createdId}`));
  assert.equal(row.name, 'Test Analog Station');
  assert.equal(row.lat, 64.9);
  assert.equal(row.env, 'volcanic');
  assert.equal(row.scores.environment, 5);
  assert.equal(row.email, 'tester@example.org');
});

await check('missing fields answer 422', async () => {
  const res = await handle(post({ name: '', country: '' }), db);
  assert.equal(res.status, 422);
  const body = await res.json();
  assert.ok(body.errors.includes('name is required'));
  assert.ok(body.errors.includes('country is required'));
});

await check('out-of-range coordinates answer 422', async () => {
  const res = await handle(post({ ...valid, lat: 120, lon: 999 }), db);
  assert.equal(res.status, 422);
});

await check('bad url and email answer 422', async () => {
  const res = await handle(post({ ...valid, url: 'javascript:alert(1)', email: 'nope' }), db);
  assert.equal(res.status, 422);
});

await check('honeypot answers 200 and stores nothing', async () => {
  const before = db.map.size;
  const res = await handle(post({ ...valid, botField: 'spam' }), db);
  assert.equal(res.status, 200);
  assert.equal((await res.json()).id, null);
  assert.equal(db.map.size, before);
});

await check('oversized body answers 413', async () => {
  const res = await handle(post({ ...valid, summary: 'x'.repeat(20000) }), db);
  assert.equal(res.status, 413);
});

await check('bad JSON answers 400', async () => {
  const res = await handle(new Request(BASE, { method: 'POST', body: '{nope' }), db);
  assert.equal(res.status, 400);
});

await check('public GET hides pending records', async () => {
  const res = await handle(get(), db);
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.count, 0);
  assert.deepEqual(body.sites, []);
});

await check('queue listing needs the token', async () => {
  assert.equal((await handle(get('?review=pending'), db)).status, 401);
});

await check('moderator can list the pending queue', async () => {
  const res = await handle(get('?review=pending', admin), db);
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.count, 1);
  assert.equal(body.records[0].id, createdId);
});

await check('approve moves the record', async () => {
  const res = await handle(post({}, `/${createdId}/approve`, admin), db);
  assert.equal(res.status, 200);
  assert.ok(db.map.has(`approved/${createdId}`));
  assert.ok(!db.map.has(`pending/${createdId}`));
});

await check('approved record reaches the public feed without contact fields', async () => {
  const res = await handle(get(), db);
  const body = await res.json();
  assert.equal(body.count, 1);
  const site = body.sites[0];
  assert.equal(site.name, 'Test Analog Station');
  assert.equal(site.community, true);
  assert.equal(site.id, `db-${createdId}`);
  assert.equal(site.email, undefined);
  assert.equal(site.evidence, undefined);
  assert.equal(site.submittedBy, undefined);
  assert.equal(site.scores.isolation, 4);
});

await check('reject moves it back out of the public feed', async () => {
  const res = await handle(post({}, `/${createdId}/reject`, admin), db);
  assert.equal(res.status, 200);
  const body = await (await handle(get(), db)).json();
  assert.equal(body.count, 0);
});

await check('unknown id answers 404', async () => {
  const res = await handle(post({}, '/20200101000000-aaaaaa/approve', admin), db);
  assert.equal(res.status, 404);
});

await check('malformed id answers 400', async () => {
  const res = await handle(post({}, '/not-an-id/approve', admin), db);
  assert.equal(res.status, 400);
});

await check('unknown action answers 400', async () => {
  const res = await handle(post({}, `/${createdId}/launch`, admin), db);
  assert.equal(res.status, 400);
});

await check('delete removes the record', async () => {
  const res = await handle(post({}, `/${createdId}/delete`, admin), db);
  assert.equal(res.status, 200);
  assert.equal([...db.map.keys()].filter((k) => k.includes(createdId)).length, 0);
});

await check('wrong token answers 401', async () => {
  const res = await handle(get('?review=pending', { 'x-atlas-token': 'wrong-length-x' }), db);
  assert.equal(res.status, 401);
});

await check('unset token answers 503 and leaves public GET working', async () => {
  delete process.env.ATLAS_ADMIN_TOKEN;
  assert.equal((await handle(get('?review=pending', admin), db)).status, 503);
  assert.equal((await handle(get(), db)).status, 200);
  process.env.ATLAS_ADMIN_TOKEN = 'secret-token-value';
});

await check('PUT answers 405', async () => {
  const res = await handle(new Request(BASE, { method: 'PUT' }), db);
  assert.equal(res.status, 405);
});

console.log(`\n${passed} checks passed`);
