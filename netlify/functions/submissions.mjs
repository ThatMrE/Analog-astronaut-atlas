/* Atlas submissions API, backed by Netlify Blobs.
 *
 *   POST   /api/submissions            public: queue a location for review
 *   GET    /api/submissions            public: approved records, for the map
 *   GET    /api/submissions?review=... moderator: list a queue
 *   POST   /api/submissions/:id/approve|reject|delete   moderator
 *
 * Moderator calls carry the ATLAS_ADMIN_TOKEN value in an x-atlas-token
 * header. Without that variable set, moderator routes answer 503 and the
 * public routes keep working.
 *
 * Keys are prefixed by review state, so a queue listing never reads a record
 * it does not need. Nothing here does read-modify-write on a shared key.
 */

import { getStore } from '@netlify/blobs';
import { validate, toPublic } from '../lib/submissions.mjs';

const STORE = 'atlas-submissions';
const STATES = ['pending', 'approved', 'rejected'];
const MAX_BODY = 16 * 1024;

const json = (data, status = 200, headers = {}) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', ...headers }
  });

function store() {
  return getStore({ name: STORE, consistency: 'strong' });
}

function authorized(req) {
  const expected = process.env.ATLAS_ADMIN_TOKEN;
  if (!expected) return 'unset';
  const got = req.headers.get('x-atlas-token') || '';
  if (got.length !== expected.length) return false;
  let diff = 0;
  for (let i = 0; i < expected.length; i++) diff |= got.charCodeAt(i) ^ expected.charCodeAt(i);
  return diff === 0;
}

async function readState(db, state, limit = 500) {
  const { blobs } = await db.list({ prefix: `${state}/` });
  const keys = blobs.map((b) => b.key).sort().reverse().slice(0, limit);
  const rows = await Promise.all(
    keys.map((key) => db.get(key, { type: 'json' }).catch(() => null))
  );
  return rows.filter(Boolean);
}

/* `db` is injectable so scripts/test-submissions.mjs can drive every branch
   against an in-memory store, with no Netlify and no network. */
export async function handle(req, db = store()) {
  const url = new URL(req.url);
  const parts = url.pathname.replace(/^\/api\/submissions\/?/, '').split('/').filter(Boolean);

  /* ---- moderator actions: /api/submissions/:id/:action ---- */
  if (parts.length === 2) {
    const auth = authorized(req);
    if (auth === 'unset') return json({ error: 'Moderation is not configured on this site.' }, 503);
    if (!auth) return json({ error: 'Not authorized.' }, 401);
    if (req.method !== 'POST') return json({ error: 'Use POST.' }, 405);

    const [id, action] = parts;
    if (!/^[0-9]{14}-[a-z0-9]{6}$/.test(id)) return json({ error: 'Bad id.' }, 400);

    let found = null, fromKey = null;
    for (const state of STATES) {
      const row = await db.get(`${state}/${id}`, { type: 'json' }).catch(() => null);
      if (row) { found = row; fromKey = `${state}/${id}`; break; }
    }
    if (!found) return json({ error: 'Not found.' }, 404);

    if (action === 'delete') {
      await db.delete(fromKey);
      return json({ ok: true, id, deleted: true });
    }

    const next = action === 'approve' ? 'approved' : action === 'reject' ? 'rejected' : null;
    if (!next) return json({ error: 'Unknown action.' }, 400);

    const updated = { ...found, review: next, reviewedAt: new Date().toISOString() };
    await db.setJSON(`${next}/${id}`, updated);
    if (fromKey !== `${next}/${id}`) await db.delete(fromKey);
    return json({ ok: true, id, review: next });
  }

  if (parts.length) return json({ error: 'Not found.' }, 404);

  /* ---- GET ---- */
  if (req.method === 'GET') {
    const wanted = url.searchParams.get('review');

    if (!wanted || wanted === 'approved') {
      const rows = await readState(db, 'approved');
      return json(
        { count: rows.length, sites: rows.map(toPublic) },
        200,
        { 'cache-control': 'public, max-age=60, stale-while-revalidate=600' }
      );
    }

    const auth = authorized(req);
    if (auth === 'unset') return json({ error: 'Moderation is not configured on this site.' }, 503);
    if (!auth) return json({ error: 'Not authorized.' }, 401);
    if (!STATES.includes(wanted)) return json({ error: 'Unknown queue.' }, 400);

    const rows = await readState(db, wanted);
    return json({ count: rows.length, review: wanted, records: rows }, 200, {
      'cache-control': 'no-store'
    });
  }

  /* ---- POST a new submission ---- */
  if (req.method === 'POST') {
    const raw = await req.text();
    if (raw.length > MAX_BODY) return json({ error: 'Submission is too large.' }, 413);

    let body;
    try { body = JSON.parse(raw || '{}'); }
    catch { return json({ error: 'Send JSON.' }, 400); }

    const { ok, errors, record } = validate(body);
    if (!ok) {
      /* The honeypot answers 200 so a bot learns nothing. */
      if (errors.includes('rejected')) return json({ ok: true, id: null });
      return json({ error: 'Check the form.', errors }, 422);
    }

    await db.setJSON(`pending/${record.id}`, record, { onlyIfNew: true });
    return json({ ok: true, id: record.id, review: 'pending' }, 201);
  }

  return json({ error: 'Use GET or POST.' }, 405);
}

export default async (req) => handle(req);

export const config = {
  path: ['/api/submissions', '/api/submissions/:id/:action']
};
