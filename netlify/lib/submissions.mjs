/* Shared validation and shaping for atlas submissions.
   Kept separate from the function so a test can drive it without Netlify. */

export const CRITERIA = [
  'isolation', 'environment', 'duration', 'eva',
  'comms', 'closure', 'ops', 'science'
];

export const ENVIRONMENTS = [
  'desert', 'volcanic', 'polar', 'arctic', 'cave',
  'underwater', 'crater', 'altitude', 'chamber', 'analog-terrain'
];

export const TARGETS = ['Mars', 'Moon', 'Moon & Mars', 'Deep space'];
export const SITE_STATES = ['active', 'seasonal', 'dormant', 'planned', 'historic'];
export const KINDS = ['new', 'correction', 'coords', 'score'];

const LIMITS = {
  name: 120, operator: 160, country: 80, url: 300,
  crew: 60, duration: 80, summary: 1500, evidence: 1500,
  submittedBy: 100, email: 160
};

function text(value, max) {
  if (typeof value !== 'string') return '';
  return value.trim().replace(/\s+/g, ' ').slice(0, max);
}

function pick(value, allowed, fallback) {
  return allowed.includes(value) ? value : fallback;
}

function num(value) {
  const n = typeof value === 'number' ? value : parseFloat(value);
  return Number.isFinite(n) ? n : null;
}

export function makeId(now = Date.now(), rand = Math.random) {
  const stamp = new Date(now).toISOString().replace(/[-:.TZ]/g, '').slice(0, 14);
  const tail = rand().toString(36).slice(2, 8).padEnd(6, '0');
  return `${stamp}-${tail}`;
}

/* Returns { ok, errors, record }. Never throws on bad input. */
export function validate(input, now = Date.now()) {
  const errors = [];
  const body = input && typeof input === 'object' ? input : {};

  if (text(body.botField, 200)) errors.push('rejected');

  const name = text(body.name, LIMITS.name);
  const country = text(body.country, LIMITS.country);
  const lat = num(body.lat);
  const lon = num(body.lon);

  if (!name) errors.push('name is required');
  if (!country) errors.push('country is required');
  if (lat === null || lat < -90 || lat > 90) errors.push('lat must be between -90 and 90');
  if (lon === null || lon < -180 || lon > 180) errors.push('lon must be between -180 and 180');

  const url = text(body.url, LIMITS.url);
  if (url && !/^https?:\/\/[^\s]+$/i.test(url)) errors.push('url must start with http');

  const email = text(body.email, LIMITS.email);
  if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) errors.push('email is not valid');

  const scores = {};
  for (const key of CRITERIA) {
    const raw = num((body.scores || {})[key]);
    scores[key] = raw === null ? 0 : Math.max(0, Math.min(5, Math.round(raw)));
  }

  if (errors.length) return { ok: false, errors, record: null };

  return {
    ok: true,
    errors: [],
    record: {
      id: makeId(now),
      review: 'pending',
      createdAt: new Date(now).toISOString(),
      reviewedAt: null,
      kind: pick(text(body.kind, 20), KINDS, 'new'),
      name,
      operator: text(body.operator, LIMITS.operator),
      country,
      lat: Math.round(lat * 1e6) / 1e6,
      lon: Math.round(lon * 1e6) / 1e6,
      env: pick(text(body.env, 40), ENVIRONMENTS, 'desert'),
      target: pick(text(body.target, 40), TARGETS, 'Mars'),
      siteStatus: pick(text(body.siteStatus, 20), SITE_STATES, 'active'),
      url,
      crew: text(body.crew, LIMITS.crew),
      duration: text(body.duration, LIMITS.duration),
      summary: text(body.summary, LIMITS.summary),
      evidence: text(body.evidence, LIMITS.evidence),
      submittedBy: text(body.submittedBy, LIMITS.submittedBy),
      email,
      scores
    }
  };
}

/* The shape the map consumes. Drops the contact fields on purpose:
   an approved record goes public, an email address does not. */
export function toPublic(record) {
  return {
    id: `db-${record.id}`,
    name: record.name,
    alias: '',
    operator: record.operator,
    country: record.country,
    flag: '📡',
    region: 'Community',
    lat: record.lat,
    lon: record.lon,
    precision: 'approx',
    env: record.env,
    kind: 'habitat',
    target: record.target,
    status: record.siteStatus,
    since: '',
    crew: record.crew,
    duration: record.duration,
    url: record.url,
    summary: record.summary,
    scores: record.scores,
    community: true,
    approvedAt: record.reviewedAt
  };
}
