/* ============================================================
   THE ANALOG ATLAS — application
   One script across seven pages. Every renderer is null-safe and
   simply does nothing when its mount point is absent, so each page
   loads only the behaviour it actually has markup for.
   ============================================================ */
(function () {
'use strict';

var AFI = window.AFI;
var BASE = window.ANALOG_SITES;
var LS_KEY = 'analog-atlas:local-sites:v1';
var LS_W   = 'analog-atlas:weights:v1';

var weights = loadWeights();
var localSites = loadLocal();
var selectedId = null;
var sortKey = 'afi', sortDir = -1;
var map, markerLayer, markers = {};

/* ───────────────────────── helpers ───────────────────────── */

function $(s, r) { return (r || document).querySelector(s); }
function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
function esc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
var communitySites = [];
function all() { return BASE.concat(communitySites, localSites); }
function afi(site) { return AFI.scoreWith(site, weights); }
function page() { return document.body.getAttribute('data-page') || ''; }

function tierColor(t) {
  if (!tierColor.cache) {
    var s = getComputedStyle(document.documentElement);
    var pick = function (name, fallback) {
      return (s.getPropertyValue(name) || fallback).trim();
    };
    tierColor.cache = {
      I: pick('--t1', '#708aa5'),
      II: pick('--t2', '#7fb3ff'),
      III: pick('--t3', '#5ce1e6'),
      IV: pick('--t4', '#ffc14d'),
      V: pick('--t5', '#ff7a3d')
    };
  }
  return tierColor.cache[t.code] || tierColor.cache.I;
}

var ENV_LABEL = {
  desert: 'Desert', volcanic: 'Volcanic', polar: 'Polar', arctic: 'Arctic',
  cave: 'Cave / lava tube', underwater: 'Underwater', crater: 'Impact crater',
  altitude: 'High altitude', chamber: 'Sealed chamber', 'analog-terrain': 'Analog terrain'
};
var KIND_LABEL = {
  habitat: 'Crewed habitat', chamber: 'Isolation chamber', field: 'Field test site',
  expedition: 'Expedition analog', underwater: 'Undersea habitat', planned: 'Planned',
  historic: 'Historic'
};

function loadWeights() {
  var w = {};
  AFI.CRITERIA.forEach(function (c) { w[c.key] = c.weight; });
  try {
    var s = JSON.parse(localStorage.getItem(LS_W) || 'null');
    if (s) AFI.CRITERIA.forEach(function (c) { if (typeof s[c.key] === 'number') w[c.key] = s[c.key]; });
  } catch (e) { /* ignore */ }
  return w;
}
function saveWeights() { try { localStorage.setItem(LS_W, JSON.stringify(weights)); } catch (e) {} }

function loadLocal() {
  try { return JSON.parse(localStorage.getItem(LS_KEY) || '[]') || []; }
  catch (e) { return []; }
}
function saveLocal() { try { localStorage.setItem(LS_KEY, JSON.stringify(localSites)); } catch (e) {} }

function isDefaultWeighting() {
  return AFI.CRITERIA.every(function (c) { return Math.abs(weights[c.key] - c.weight) < 0.0005; });
}

/* ───────────────────────── static content ───────────────────────── */

function renderDefinition() {
  var el = $('#defineGrid'); if (!el) return;
  el.innerHTML = AFI.DEFINITION.map(function (d) {
    return '<article class="card"><div class="num">CONDITION ' + d.n + '</div>' +
      '<h3>' + esc(d.title) + '</h3><p>' + esc(d.body) + '</p></article>';
  }).join('');
}

function renderCriteria() {
  var el = $('#critGrid'); if (!el) return;
  el.innerHTML = AFI.CRITERIA.map(function (c) {
    return '<article class="card crit">' +
      '<div class="crit-head"><span class="crit-code">' + c.code + '</span>' +
      '<h3 style="margin:0">' + esc(c.name) + '</h3>' +
      '<span class="crit-w" data-wlabel="' + c.key + '">' + Math.round(weights[c.key] * 100) + '%</span></div>' +
      '<p class="crit-short">' + esc(c.short) + '</p>' +
      '<p class="detail">' + esc(c.detail) + '</p>' +
      '<ul class="anchors">' + c.anchors.map(function (a) {
        var i = a.indexOf('—');
        return '<li><b>' + esc(a.slice(0, i).trim()) + '</b><span>' + esc(a.slice(i + 1).trim()) + '</span></li>';
      }).join('') + '</ul></article>';
  }).join('');
}

function renderTiers() {
  var el = $('#tierLegend'); if (!el) return;
  el.innerHTML = AFI.TIERS.map(function (t) {
    var i = AFI.TIERS.indexOf(t);
    var next = i === 0 ? '100' : (AFI.TIERS[i - 1].min - 0.1).toFixed(1);
    return '<div class="tier-row"><div class="tier-badge ' + t.cls + '">' + t.code + '</div>' +
      '<div><b>' + esc(t.name) + '</b> <span style="font-family:var(--mono);color:var(--text-faint)">· AFI ' +
      t.min + '–' + next + '</span><br><span>' + esc(t.blurb) + '</span></div></div>';
  }).join('');
}

function renderWeightPanel() {
  var el = $('#weightPanel'); if (!el) return;
  el.innerHTML = AFI.CRITERIA.map(function (c) {
    return '<div class="weight"><label for="w_' + c.key + '">' + c.code +
      ' <i data-wval="' + c.key + '">' + Math.round(weights[c.key] * 100) + '%</i></label>' +
      '<input type="range" id="w_' + c.key + '" data-wkey="' + c.key + '" min="0" max="30" step="1" value="' +
      Math.round(weights[c.key] * 100) + '"></div>';
  }).join('');

  $$('#weightPanel input[type=range]').forEach(function (inp) {
    inp.addEventListener('input', function () {
      weights[inp.dataset.wkey] = Number(inp.value) / 100;
      syncWeightLabels(); saveWeights(); refresh();
    });
  });
}

function syncWeightLabels() {
  var sum = 0;
  AFI.CRITERIA.forEach(function (c) { sum += weights[c.key]; });
  AFI.CRITERIA.forEach(function (c) {
    var pct = sum ? Math.round((weights[c.key] / sum) * 100) : 0;
    var a = $('[data-wval="' + c.key + '"]'); if (a) a.textContent = pct + '%';
    var b = $('[data-wlabel="' + c.key + '"]'); if (b) b.textContent = pct + '%';
  });
  renderWeightReadout();
}

/* Compact "your current weighting" strip, shown on map and ranking pages. */
function renderWeightReadout() {
  var el = $('#weightReadout'); if (!el) return;
  var sum = 0;
  AFI.CRITERIA.forEach(function (c) { sum += weights[c.key]; });
  var chips = AFI.CRITERIA.map(function (c) {
    var pct = sum ? Math.round((weights[c.key] / sum) * 100) : 0;
    var off = Math.abs(weights[c.key] - c.weight) >= 0.0005;
    return '<span class="wchip' + (off ? ' off' : '') + '">' + c.code + ' ' + pct + '%</span>';
  }).join('');
  el.innerHTML =
    '<span class="wchip-label">' + (isDefaultWeighting() ? 'Default weighting' : 'Your weighting') + '</span>' +
    chips +
    '<a class="wchip-edit" href="/fidelity-index.html">' +
    (isDefaultWeighting() ? 'Adjust →' : 'Change →') + '</a>';
}

function applyPreset(next) {
  AFI.CRITERIA.forEach(function (c) { weights[c.key] = next[c.key]; });
  $$('#weightPanel input[type=range]').forEach(function (inp) {
    inp.value = Math.round(weights[inp.dataset.wkey] * 100);
  });
  syncWeightLabels(); saveWeights(); refresh();
}

/* ───────────────────────── filters ───────────────────────── */

function filtered() {
  if (!$('#q')) return all();
  var q = ($('#q').value || '').trim().toLowerCase();
  var region = $('#fRegion').value, env = $('#fEnv').value;
  var target = $('#fTarget').value, status = $('#fStatus').value, tier = $('#fTier').value;

  return all().filter(function (s) {
    if (region && s.region !== region) return false;
    if (env && s.env !== env) return false;
    if (target && s.target !== target) return false;
    if (status && s.status !== status) return false;
    if (tier && AFI.tier(afi(s)).code !== tier) return false;
    if (q) {
      var hay = [s.name, s.alias, s.operator, s.country, s.region, s.summary].join(' ').toLowerCase();
      if (hay.indexOf(q) === -1) return false;
    }
    return true;
  });
}

function fillSelect(sel, values, labeler) {
  if (!sel) return;
  var cur = sel.value;
  var first = sel.options[0].outerHTML;
  sel.innerHTML = first + values.map(function (v) {
    return '<option value="' + esc(v) + '">' + esc(labeler ? labeler(v) : v) + '</option>';
  }).join('');
  sel.value = cur;
}

function buildFilters() {
  if (!$('#fRegion')) return;
  var list = all();
  var uniq = function (k) {
    var out = [];
    list.forEach(function (s) { if (s[k] && out.indexOf(s[k]) === -1) out.push(s[k]); });
    return out.sort();
  };
  fillSelect($('#fRegion'), uniq('region'));
  fillSelect($('#fEnv'), uniq('env'), function (v) { return ENV_LABEL[v] || v; });
  fillSelect($('#fTarget'), uniq('target'));
  fillSelect($('#fStatus'), uniq('status'), function (v) { return v.charAt(0).toUpperCase() + v.slice(1); });
}

/* ───────────────────────── map ───────────────────────── */

function initMap() {
  var host = $('#map'); if (!host) return;

  if (typeof L === 'undefined') {
    host.innerHTML =
      '<div style="padding:34px;color:var(--text-dim);font-size:.9rem;max-width:46ch">' +
      '<b style="color:var(--plume)">Map library unavailable.</b><br><br>Leaflet is loaded from a ' +
      'CDN and this network blocked it. Everything else still works — the list, filters, ' +
      'fidelity records and data exports all run from the local dataset.</div>';
    return;
  }

  var reduceMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  map = L.map('map', {
    center: [24, 12], zoom: 2, minZoom: 2, worldCopyJump: true,
    scrollWheelZoom: false, attributionControl: true,
    zoomAnimation: !reduceMotion,
    fadeAnimation: !reduceMotion,
    markerZoomAnimation: !reduceMotion
  });
  map.on('click', function () { map.scrollWheelZoom.enable(); });
  map.on('mouseout', function () { map.scrollWheelZoom.disable(); });

  /* OpenStreetMap's own tiles: open data, open source, and no API key.
     Rechecked December 2026: a CARTO raster tile still answers 200 with an
     "API KEY REQUIRED" watermark, while tile.openstreetmap.org returns a map.
     OSM ships a light map; .leaflet-tile-pane darkens it in CSS to match the
     theme, which leaves markers and popups untouched. */
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom: 19
  }).addTo(map);

  markerLayer = L.layerGroup().addTo(map);

  map.on('popupopen', function (e) {
    var a = e.popup.getElement().querySelector('[data-open]');
    if (a) a.addEventListener('click', function (ev) {
      ev.preventDefault(); select(a.getAttribute('data-open'), false);
    });
  });
}

function drawMarkers(list) {
  if (!markerLayer) return;
  markerLayer.clearLayers();
  markers = {};
  list.forEach(function (s) {
    var score = afi(s);
    var t = AFI.tier(score);
    var col = s.local ? '#9d7bff' : s.community ? '#6fe3a4' : tierColor(t);
    var size = 9 + Math.round(score / 8);
    var pulse = score >= 70 ? ' pulse' : '';
    var icon = L.divIcon({
      className: '',
      html: '<div class="marker-dot' + pulse + '" style="color:' + col +
            ';width:' + size + 'px;height:' + size + 'px"></div>',
      iconSize: [size, size], iconAnchor: [size / 2, size / 2]
    });
    var m = L.marker([s.lat, s.lon], { icon: icon, title: s.name }).addTo(markerLayer);
    m.bindPopup(
      '<b>' + esc(s.name) + '</b><br>' +
      '<span style="color:#97a3c4">' + esc(s.flag || '') + ' ' + esc(s.country) + ' · ' +
      esc(ENV_LABEL[s.env] || s.env) + '</span><br>' +
      '<span style="font-family:ui-monospace,monospace">AFI ' + score.toFixed(1) +
      ' · Tier ' + t.code + '</span><br>' +
      '<a href="#' + esc(s.id) + '" data-open="' + esc(s.id) + '">Open full record →</a>'
    );
    m.on('click', function () { select(s.id, false); });
    markers[s.id] = m;
  });
}

/* ───────────────────────── list ───────────────────────── */

function drawList(list) {
  var el = $('#siteList'); if (!el) return;
  var sorted = list.slice().sort(function (a, b) { return afi(b) - afi(a); });
  el.innerHTML = sorted.map(function (s) {
    var score = afi(s), t = AFI.tier(score);
    return '<div class="site-item' + (s.id === selectedId ? ' on' : '') + '" data-id="' + esc(s.id) + '">' +
      '<b>' + esc(s.flag || '') + ' ' + esc(s.name) + '</b>' +
      '<span class="afi-chip" style="background:' + (s.local ? '#9d7bff' : s.community ? '#6fe3a4' : tierColor(t)) + '">' +
      score.toFixed(0) + '</span>' +
      '<small>' + esc(s.country) + ' · ' + esc(ENV_LABEL[s.env] || s.env) + ' · ' + esc(s.status) + '</small>' +
      '</div>';
  }).join('') || '<div style="padding:20px;color:var(--text-faint);font-size:.85rem">No locations match those filters.</div>';

  $$('#siteList .site-item').forEach(function (row) {
    row.addEventListener('click', function () { select(row.dataset.id, true); });
  });
  var c = $('#shownCount');
  if (c) c.textContent = list.length + ' of ' + all().length + ' shown';
}

/* ───────────────────────── ranking table ───────────────────────── */

function drawTable(list) {
  var body = $('#rankBody'); if (!body) return;
  var rows = list.slice();
  rows.sort(function (a, b) {
    var va, vb;
    if (['name', 'country', 'env'].indexOf(sortKey) >= 0) {
      va = String(a[sortKey] || '').toLowerCase();
      vb = String(b[sortKey] || '').toLowerCase();
      return va < vb ? -sortDir : va > vb ? sortDir : 0;
    }
    if (sortKey === 'afi' || sortKey === 'tier' || sortKey === 'rank') { va = afi(a); vb = afi(b); }
    else { va = (a.scores || {})[sortKey] || 0; vb = (b.scores || {})[sortKey] || 0; }
    return (va - vb) * sortDir;
  });

  body.innerHTML = rows.map(function (s, i) {
    var score = afi(s), t = AFI.tier(score), sc = s.scores || {};
    return '<tr data-id="' + esc(s.id) + '">' +
      '<td class="num" style="color:var(--text-faint)">' + (i + 1) + '</td>' +
      '<td><b>' + esc(s.flag || '') + ' ' + esc(s.name) + '</b><br>' +
      '<span style="color:var(--text-faint);font-size:.78rem">' + esc(s.operator || '') + '</span></td>' +
      '<td style="color:var(--text-dim)">' + esc(s.country) + '</td>' +
      '<td style="color:var(--text-dim)">' + esc(ENV_LABEL[s.env] || s.env) + '</td>' +
      '<td class="num" style="color:' + tierColor(t) + ';font-weight:700">' + score.toFixed(1) + '</td>' +
      '<td><span class="tier-badge ' + t.cls + '" style="display:inline-block;padding:2px 8px;font-size:.7rem">' + t.code + '</span></td>' +
      ['isolation', 'environment', 'duration', 'eva', 'comms', 'closure', 'ops', 'science'].map(function (k) {
        return '<td class="num" style="color:var(--text-dim)">' + (sc[k] != null ? sc[k] : '–') + '</td>';
      }).join('') +
      '</tr>';
  }).join('');

  $$('#rankBody tr').forEach(function (tr) {
    tr.addEventListener('click', function () { select(tr.dataset.id, true); });
  });
}

/* ───────────────────────── detail drawer ───────────────────────── */

function radar(site) {
  var R = 92, cx = 118, cy = 112, n = AFI.CRITERIA.length;
  function pt(i, r) {
    var a = (Math.PI * 2 * i / n) - Math.PI / 2;
    return [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
  }
  var rings = '';
  [0.25, 0.5, 0.75, 1].forEach(function (f) {
    var pts = [];
    for (var i = 0; i < n; i++) pts.push(pt(i, R * f).map(function (v) { return v.toFixed(1); }).join(','));
    rings += '<polygon points="' + pts.join(' ') + '" fill="none" stroke="#26304d" stroke-width="1"/>';
  });
  var axes = '', labels = '', shape = [];
  for (var i = 0; i < n; i++) {
    var c = AFI.CRITERIA[i];
    var v = (site.scores || {})[c.key] || 0;
    var o = pt(i, R), l = pt(i, R + 17), s = pt(i, R * (v / 5));
    axes += '<line x1="' + cx + '" y1="' + cy + '" x2="' + o[0].toFixed(1) + '" y2="' + o[1].toFixed(1) + '" stroke="#1b2136"/>';
    labels += '<text x="' + l[0].toFixed(1) + '" y="' + (l[1] + 4).toFixed(1) +
      '" text-anchor="middle" font-size="9" font-family="ui-monospace,monospace" fill="var(--text-faint)">' + c.code + '</text>';
    shape.push(s.map(function (q) { return q.toFixed(1); }).join(','));
  }
  return '<svg class="radar" width="236" height="236" viewBox="0 0 236 236" role="img" aria-label="Fidelity profile">' +
    rings + axes +
    '<polygon points="' + shape.join(' ') + '" fill="rgba(92,225,230,.18)" stroke="#5ce1e6" stroke-width="2"/>' +
    shape.map(function (p) {
      var xy = p.split(',');
      return '<circle cx="' + xy[0] + '" cy="' + xy[1] + '" r="2.6" fill="#ff7a3d"/>';
    }).join('') + labels + '</svg>';
}

function select(id, pan) {
  var s = all().filter(function (x) { return x.id === id; })[0];
  if (!s) return;

  /* No drawer on this page — hand off to the map page, which deep-links by hash. */
  if (!$('#detail')) { window.location.href = '/index.html#' + encodeURIComponent(id); return; }

  selectedId = id;
  var score = afi(s), t = AFI.tier(score), col = tierColor(t);

  var bars = AFI.CRITERIA.map(function (c) {
    var v = (s.scores || {})[c.key] || 0;
    return '<div class="bar"><span title="' + esc(c.name) + '">' + c.code + '</span>' +
      '<span class="track"><span class="fill" style="width:' + (v / 5 * 100) + '%"></span></span>' +
      '<span style="text-align:right;color:var(--text)">' + v + '</span></div>';
  }).join('');

  function row(k, v) { return '<dt>' + k + '</dt><dd>' + v + '</dd>'; }

  $('#detailIn').innerHTML =
    '<button class="detail-close" id="detailClose" aria-label="Close">✕</button>' +
    '<h3>' + esc(s.flag || '') + ' ' + esc(s.name) + '</h3>' +
    '<p class="sub">' + esc(s.alias && s.alias !== s.name ? s.alias + ' · ' : '') + esc(s.operator || '') + '</p>' +
    '<div class="afi-hero">' +
      '<span class="afi-big" style="color:' + col + '">' + score.toFixed(1) + '</span>' +
      '<div><span class="afi-tier ' + t.cls + '">TIER ' + t.code + ' · ' + esc(t.name.toUpperCase()) + '</span>' +
      '<div style="font-family:var(--mono);font-size:.68rem;color:var(--text-faint);margin-top:6px">' +
      'Analog Fidelity Index · <a href="/fidelity-index.html">' +
      (isDefaultWeighting() ? 'default weighting' : 'your weighting') + '</a></div></div>' +
    '</div>' +
    radar(s) +
    '<div class="bars">' + bars + '</div>' +
    '<p class="body" style="margin-top:20px">' + esc(s.summary || '') + '</p>' +
    '<dl class="kv">' +
      row('Country', esc(s.country) + (s.region ? ' · ' + esc(s.region) : '')) +
      row('Coordinates', '<span style="font-family:var(--mono)">' + s.lat.toFixed(4) + ', ' + s.lon.toFixed(4) +
          '</span> <span style="color:var(--text-faint)">(' + esc(s.precision || 'approx') + ')</span>') +
      row('Environment', esc(ENV_LABEL[s.env] || s.env)) +
      row('Type', esc(KIND_LABEL[s.kind] || s.kind)) +
      row('Target', esc(s.target || '—')) +
      row('Status', esc(s.status || '—')) +
      row('Since', esc(s.since || '—')) +
      row('Crew', esc(s.crew || '—')) +
      row('Duration', esc(s.duration || '—')) +
      (s.url ? row('Website', '<a href="' + esc(s.url) + '" target="_blank" rel="noopener">' +
        esc(String(s.url).replace(/^https?:\/\//, '').replace(/\/$/, '')) + ' ↗</a>') : '') +
    '</dl>' +
    (s.local ? '<div class="callout" style="margin-top:14px">Added by you in this browser. ' +
      'It is not part of the published dataset until a moderator reviews it.</div>' : '') +
    (s.community ? '<div class="callout" style="margin-top:14px">A community submission, ' +
      'approved by a moderator and stored in the atlas datastore. Its scores come from the ' +
      'submitter, not from the atlas editors.</div>' : '') +
    '<div class="btn-row">' +
      '<a class="btn" href="https://www.openstreetmap.org/?mlat=' + s.lat + '&mlon=' + s.lon +
        '#map=9/' + s.lat + '/' + s.lon + '" target="_blank" rel="noopener">View on OSM ↗</a>' +
      '<a class="btn" href="/submit.html?site=' + encodeURIComponent(s.id) + '">Challenge this score</a>' +
    '</div>';

  var d = $('#detail');
  d.classList.add('open');
  d.setAttribute('aria-hidden', 'false');
  $('#detailClose').addEventListener('click', closeDetail);

  if (pan && markers[s.id]) {
    map.setView([s.lat, s.lon], Math.max(map.getZoom(), 5));
    markers[s.id].openPopup();
  }
  drawList(filtered());
}

function closeDetail() {
  var d = $('#detail'); if (!d) return;
  d.classList.remove('open');
  d.setAttribute('aria-hidden', 'true');
  if (window.location.hash) {
    history.replaceState(null, '', window.location.pathname + window.location.search);
  }
}
document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeDetail(); });

/* ───────────────────────── stats ───────────────────────── */

function drawStats() {
  var list = all();
  var countries = {}, active = 0, high = 0;
  list.forEach(function (s) {
    countries[s.country] = 1;
    if (s.status === 'active' || s.status === 'seasonal') active++;
    var code = AFI.tier(afi(s)).code;
    if (code === 'IV' || code === 'V') high++;
  });
  var set = function (id, v) { var el = document.getElementById(id); if (el) el.textContent = v; };
  set('statSites', list.length);
  set('statCountries', Object.keys(countries).length);
  set('statActive', active);
  set('statPeak', high);
  $$('[data-count="sites"]').forEach(function (el) { el.textContent = list.length; });
  $$('[data-count="countries"]').forEach(function (el) { el.textContent = Object.keys(countries).length; });
}

/* ───────────────────────── exports ───────────────────────── */

function exportRows() {
  return all().map(function (s) {
    var o = JSON.parse(JSON.stringify(s));
    o.afi_default = AFI.score(s);
    o.afi_current = afi(s);
    o.tier = AFI.tier(afi(s)).code;
    return o;
  });
}
function download(name, mime, text) {
  var b = new Blob([text], { type: mime });
  var a = document.createElement('a');
  a.href = URL.createObjectURL(b); a.download = name;
  document.body.appendChild(a); a.click();
  setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
}
function toGeoJSON() {
  return JSON.stringify({
    type: 'FeatureCollection',
    features: exportRows().map(function (s) {
      var p = JSON.parse(JSON.stringify(s));
      delete p.lat; delete p.lon;
      return { type: 'Feature', geometry: { type: 'Point', coordinates: [s.lon, s.lat] }, properties: p };
    })
  }, null, 2);
}
function toCSV() {
  var cols = ['id', 'name', 'operator', 'country', 'region', 'lat', 'lon', 'precision', 'env', 'kind',
    'target', 'status', 'since', 'crew', 'duration', 'url', 'afi_default', 'afi_current', 'tier']
    .concat(AFI.CRITERIA.map(function (c) { return 'score_' + c.key; }));
  var cell = function (v) {
    v = v == null ? '' : String(v);
    return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v;
  };
  var lines = [cols.join(',')];
  exportRows().forEach(function (s) {
    lines.push(cols.map(function (c) {
      if (c.indexOf('score_') === 0) return cell((s.scores || {})[c.slice(6)]);
      return cell(s[c]);
    }).join(','));
  });
  return lines.join('\n');
}

var DL = {
  json: function () { download('analog-atlas.json', 'application/json', JSON.stringify(exportRows(), null, 2)); },
  geo:  function () { download('analog-atlas.geojson', 'application/geo+json', toGeoJSON()); },
  csv:  function () { download('analog-atlas.csv', 'text/csv', toCSV()); }
};

/* ───────────────────────── submission form ───────────────────────── */

/* The score inputs are static in submit.html so Netlify detects them at deploy
   time. Here we only add the anchor tooltips and reset values. */
function renderScoreInputs() {
  if (!$('#scoreInputs')) return;
  AFI.CRITERIA.forEach(function (c) {
    var input = $('#s_' + c.key);
    if (!input) return;
    input.value = 0;
    var label = $('label[for="s_' + c.key + '"]');
    if (label) label.title = c.name + ' — ' + c.short;
  });
}

function readForm() {
  var f = $('#siteForm'); if (!f) return null;
  var scores = {};
  AFI.CRITERIA.forEach(function (c) {
    var el = $('#s_' + c.key);
    var v = Number((el && el.value) || 0);
    scores[c.key] = Math.max(0, Math.min(5, isNaN(v) ? 0 : v));
  });
  var lat = parseFloat(f.lat.value), lon = parseFloat(f.lon.value);
  if (isNaN(lat) || isNaN(lon) || lat < -90 || lat > 90 || lon < -180 || lon > 180) return null;
  return {
    id: 'local-' + Date.now().toString(36),
    name: f.name.value.trim(), alias: '',
    operator: f.operator.value.trim(), country: f.country.value.trim(),
    flag: '📍', region: 'User submitted',
    lat: lat, lon: lon, precision: 'approx',
    env: f.environment.value, kind: 'habitat', target: f.target.value,
    status: f.status.value, since: '', crew: f.crew.value.trim(),
    duration: f.duration.value.trim(), url: f.url.value.trim(),
    summary: f.summary.value.trim(), scores: scores, local: true
  };
}

/* The record the API stores. Field names match netlify/lib/submissions.mjs. */
function apiPayload(site) {
  var f = $('#siteForm');
  return {
    kind: f.submission_type ? f.submission_type.value : 'new',
    name: site.name,
    operator: site.operator,
    country: site.country,
    lat: site.lat,
    lon: site.lon,
    env: site.env,
    target: site.target,
    siteStatus: site.status,
    url: site.url,
    crew: site.crew,
    duration: site.duration,
    summary: site.summary,
    evidence: f.evidence ? f.evidence.value.trim() : '',
    submittedBy: f.submitted_by ? f.submitted_by.value.trim() : '',
    email: f.email ? f.email.value.trim() : '',
    botField: f['bot-field'] ? f['bot-field'].value : '',
    scores: site.scores
  };
}

function msg(kind, text) {
  var m = $('#formMsg'); if (!m) return;
  m.className = 'msg ' + kind;
  m.textContent = text;
}

function addLocal(site) {
  localSites.push(site);
  saveLocal(); buildFilters(); refresh(); drawStats(); renderLocalList();
}

function renderLocalList() {
  var el = $('#localList'); if (!el) return;
  if (!localSites.length) {
    el.innerHTML = '<span style="color:var(--text-faint)">Nothing added yet.</span>';
    return;
  }
  el.innerHTML = localSites.map(function (s) {
    return '<div style="display:flex;justify-content:space-between;gap:10px;padding:5px 0;border-bottom:1px solid var(--line-soft)">' +
      '<a href="/index.html#' + encodeURIComponent(s.id) + '">' + esc(s.name) + '</a>' +
      '<span style="color:var(--violet)">' + afi(s).toFixed(0) + '</span></div>';
  }).join('');
}

/* Prefill the form when arriving from a record's "Challenge this score". */
function prefillFromQuery() {
  var f = $('#siteForm'); if (!f) return;
  var m = /[?&]site=([^&]+)/.exec(window.location.search);
  if (!m) return;
  var s = all().filter(function (x) { return x.id === decodeURIComponent(m[1]); })[0];
  if (!s) return;

  $('#f_kind').value = 'score';
  f.name.value = s.name;
  f.operator.value = s.operator || '';
  f.country.value = s.country || '';
  f.lat.value = s.lat; f.lon.value = s.lon;
  if (s.url) f.url.value = s.url;
  f.crew.value = s.crew || '';
  f.duration.value = s.duration || '';
  f.environment.value = s.env; f.target.value = s.target; f.status.value = s.status;
  AFI.CRITERIA.forEach(function (c) {
    var el = $('#s_' + c.key); if (el) el.value = (s.scores || {})[c.key] || 0;
  });
  var note = $('#prefillNote');
  if (note) {
    note.style.display = 'block';
    note.innerHTML = 'Pre-filled from <b>' + esc(s.name) + '</b> — currently scored ' +
      '<b>' + AFI.score(s).toFixed(1) + '</b> (Tier ' + AFI.tier(AFI.score(s)).code + ') on the ' +
      'default weighting. Change the numbers you disagree with and say why in the evidence box.';
  }
}

/* ── Place finder on the submit page ──────────────────────────────────
   Coordinates were the hardest field to fill: a submitter had to find a
   decimal pair somewhere else and paste it in. This searches
   OpenStreetMap's Nominatim geocoder, drops a pin, and writes the numbers
   for them. The two inputs stay editable, and every step below degrades
   on its own, so a blocked CDN or a geocoder outage still leaves a form
   that can be filled by hand.

   Nominatim asks callers to stay under one request a second and to
   identify themselves. The browser sends a Referer, SEARCH_GAP holds the
   interval, and a search runs only on Enter or the button, never on a
   keystroke. */
var NOMINATIM = 'https://nominatim.openstreetmap.org/search';
var SEARCH_GAP = 1100;
var lastSearchAt = 0;
var pickMap = null, pickPin = null;

function writeCoords(lat, lon, label, country) {
  var la = $('#f_lat'), lo = $('#f_lon');
  if (!la || !lo) return;
  lat = Math.round(lat * 1e6) / 1e6;
  lon = Math.round(lon * 1e6) / 1e6;
  la.value = lat; lo.value = lon;
  var c = $('#f_country');
  if (c && !c.value.trim() && country) c.value = country;
  var out = $('#pickReadout');
  if (out) out.textContent = (label ? label + ' · ' : '') + lat + ', ' + lon;
}

function placePin(lat, lon, zoom) {
  if (!pickMap) return;
  if (!pickPin) {
    pickPin = L.marker([lat, lon], { draggable: true }).addTo(pickMap);
    /* Dragging writes the numbers but never moves the view, or the map
       would slide out from under the pointer mid-drag. */
    pickPin.on('dragend', function () {
      var p = pickPin.getLatLng();
      writeCoords(p.lat, p.lng, 'Pin moved', '');
    });
  } else {
    pickPin.setLatLng([lat, lon]);
  }
  if (zoom) pickMap.setView([lat, lon], zoom);
}

function showResults(html) {
  var box = $('#placeResults'); if (!box) return;
  box.innerHTML = html; box.hidden = false;
}

function renderPlaces(rows) {
  if (!rows.length) {
    showResults('<p class="hint">Nothing found. Try a wider place name, or type the coordinates below.</p>');
    return;
  }
  showResults(rows.map(function (r) {
    var country = (r.address && r.address.country) || '';
    return '<button type="button" class="place-hit"' +
      ' data-lat="' + r.lat + '" data-lon="' + r.lon + '"' +
      ' data-country="' + esc(country) + '"' +
      ' data-label="' + esc((r.name || r.display_name || '').split(',')[0]) + '">' +
      '<b>' + esc((r.display_name || '').split(',')[0]) + '</b>' +
      '<span>' + esc(r.display_name || '') + '</span></button>';
  }).join(''));
}

function searchPlace() {
  var input = $('#f_place'); if (!input) return;
  var text = input.value.trim();
  if (text.length < 3) { showResults('<p class="hint">Type at least three characters.</p>'); return; }

  showResults('<p class="hint">Searching…</p>');
  var wait = Math.max(0, SEARCH_GAP - (Date.now() - lastSearchAt));
  setTimeout(function () {
    lastSearchAt = Date.now();
    fetch(NOMINATIM + '?format=jsonv2&limit=5&addressdetails=1&q=' + encodeURIComponent(text))
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(renderPlaces)
      .catch(function () {
        showResults('<p class="hint">The place search did not answer. Type the coordinates below.</p>');
      });
  }, wait);
}

function initPlacePicker() {
  if (!$('#placeFinder')) return;

  var go = $('#placeGo');
  if (go) go.addEventListener('click', searchPlace);

  var input = $('#f_place');
  /* The field sits inside the form, so Enter would submit the whole
     submission instead of running a search. */
  if (input) input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { e.preventDefault(); searchPlace(); }
  });

  var box = $('#placeResults');
  if (box) box.addEventListener('click', function (e) {
    var hit = e.target.closest('[data-lat]'); if (!hit) return;
    var lat = parseFloat(hit.getAttribute('data-lat'));
    var lon = parseFloat(hit.getAttribute('data-lon'));
    writeCoords(lat, lon, hit.getAttribute('data-label'), hit.getAttribute('data-country'));
    placePin(lat, lon, 11);
    box.hidden = true;
  });

  var el = $('#pickMap');
  if (!el) return;
  if (typeof L === 'undefined') {           /* Leaflet blocked: lose the map, keep the search */
    el.style.display = 'none';
    return;
  }

  pickMap = L.map('pickMap', {
    center: [20, 0], zoom: 1, minZoom: 1,
    scrollWheelZoom: false, attributionControl: true
  });
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom: 19
  }).addTo(pickMap);
  pickMap.on('click', function (e) {
    writeCoords(e.latlng.lat, e.latlng.lng, 'Picked on the map', '');
    placePin(e.latlng.lat, e.latlng.lng, null);
  });

  /* Typing in the number boxes, or arriving from a "better coordinates"
     link, still moves the pin. */
  ['#f_lat', '#f_lon'].forEach(function (sel) {
    var f = $(sel);
    if (f) f.addEventListener('change', function () {
      var la = parseFloat($('#f_lat').value), lo = parseFloat($('#f_lon').value);
      if (isFinite(la) && isFinite(lo)) placePin(la, lo, 9);
    });
  });

  var la0 = $('#f_lat'), lo0 = $('#f_lon');
  if (la0 && la0.value && lo0 && lo0.value) {
    placePin(parseFloat(la0.value), parseFloat(lo0.value), 9);
  }
}

function wireForm() {
  var form = $('#siteForm'); if (!form) return;

  var addBtn = $('#addLocalOnly');
  if (addBtn) addBtn.addEventListener('click', function () {
    var s = readForm();
    if (!s || !s.name || !s.country) { msg('err', 'Name, country and valid coordinates are required.'); return; }
    addLocal(s);
    msg('ok', '“' + s.name + '” added to your map. It has not been sent anywhere. ' +
      'Open the map page to see it.');
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var s = readForm();
    if (!s || !s.name || !s.country) { msg('err', 'Name, country and valid coordinates are required.'); return; }

    var btn = form.querySelector('button[type=submit]');
    if (btn) { btn.disabled = true; btn.dataset.label = btn.textContent; btn.textContent = 'Sending…'; }
    msg('ok', 'Sending…');

    var done = function (kind, text) {
      if (btn) { btn.disabled = false; btn.textContent = btn.dataset.label || 'Submit'; }
      msg(kind, text);
    };

    fetch('/api/submissions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(apiPayload(s))
    }).then(function (r) {
      return r.json().then(function (body) { return { status: r.status, body: body }; });
    }).then(function (res) {
      if (res.status === 201 || res.status === 200) {
        addLocal(s);
        done('ok', 'Stored. “' + s.name + '” is in the review queue and on your own map now.');
        form.reset(); renderScoreInputs();
        return;
      }
      if (res.status === 422 && res.body && res.body.errors) {
        done('err', 'Check the form: ' + res.body.errors.join(', ') + '.');
        return;
      }
      addLocal(s);
      done('err', 'The atlas could not store that (' + res.status + '). ' +
        '“' + s.name + '” stays on your own map. Try again, or export it and send it.');
    }).catch(function () {
      addLocal(s);
      done('err', 'No answer from the atlas. “' + s.name + '” stays on your own map. ' +
        'Check your connection and try again.');
    });
  });

  var ex = $('#exportLocal');
  if (ex) ex.addEventListener('click', function () {
    if (!localSites.length) { msg('err', 'You have not added any locations yet.'); return; }
    download('analog-atlas-my-sites.json', 'application/json', JSON.stringify(localSites, null, 2));
  });

  var cl = $('#clearLocal');
  if (cl) cl.addEventListener('click', function () {
    if (!localSites.length) return;
    if (!confirm('Remove all ' + localSites.length + ' locations you added in this browser?')) return;
    localSites = []; saveLocal(); buildFilters(); refresh(); drawStats(); renderLocalList();
  });
}

/* ───────────────────────── imagery ───────────────────────── */

/* Every image on the site comes from the NASA Image and Video Library at run
   time. Mark any element with data-nasa="<search terms>" and it fills itself:
   .page-hero gets a background, figure.shot gets an <img>. Results cache in
   sessionStorage so images hold still while you move between pages. */

var IMG_CACHE = 'analog-atlas:img:v1';

function cacheGet(q) {
  try { return JSON.parse(sessionStorage.getItem(IMG_CACHE + ':' + q) || 'null'); }
  catch (e) { return null; }
}
function cacheSet(q, v) {
  try { sessionStorage.setItem(IMG_CACHE + ':' + q, JSON.stringify(v)); } catch (e) {}
}

function nasaSearch(q) {
  var hit = cacheGet(q);
  if (hit) return Promise.resolve(hit);

  return fetch('https://images-api.nasa.gov/search?media_type=image&q=' + encodeURIComponent(q))
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (j) {
      if (!j || !j.collection || !j.collection.items || !j.collection.items.length) return null;
      var items = j.collection.items.filter(function (it) { return it.links && it.links[0] && it.links[0].href; });
      if (!items.length) return null;
      var pick = items[Math.floor(Math.random() * Math.min(items.length, 12))];
      var thumb = pick.links[0].href;
      var data = (pick.data && pick.data[0]) || {};
      var out = {
        thumb: thumb,
        medium: thumb.replace('~thumb.jpg', '~medium.jpg'),
        large: thumb.replace('~thumb.jpg', '~orig.jpg'),
        title: data.title || q,
        center: data.center || 'NASA'
      };
      cacheSet(q, out);
      return out;
    })
    .catch(function () { return null; });
}

/* Load src, fall back to the thumbnail, then hand back whichever worked. */
function preload(src, fallback) {
  return new Promise(function (resolve) {
    var im = new Image();
    im.onload = function () { resolve(src); };
    im.onerror = function () {
      if (!fallback) { resolve(null); return; }
      var f = new Image();
      f.onload = function () { resolve(fallback); };
      f.onerror = function () { resolve(null); };
      f.src = fallback;
    };
    im.src = src;
  });
}

function fillHero(el, img) {
  return preload(img.medium, img.thumb).then(function (src) {
    if (!src) return false;
    el.style.backgroundImage = 'url("' + src + '")';
    el.classList.add('has-img');
    var credit = el.querySelector('.credit');
    if (credit) credit.textContent = img.title.slice(0, 80) + ' · ' + img.center;
    return true;
  });
}

function fillFigure(el, img) {
  return preload(img.medium, img.thumb).then(function (src) {
    if (!src) { el.classList.add('img-missing'); return false; }
    var im = new Image();
    im.loading = 'lazy';
    im.alt = img.title;
    im.src = src;
    el.insertBefore(im, el.firstChild);
    var cap = el.querySelector('figcaption');
    if (cap) {
      cap.textContent = (el.dataset.caption ? el.dataset.caption + ' · ' : '') +
        img.title.slice(0, 70);
    }
    el.classList.add('has-img');
    return true;
  });
}

function loadImagery() {
  var slots = $$('[data-nasa]');
  if (!slots.length) return;

  var done = 0, ok = 0;
  slots.forEach(function (el) {
    nasaSearch(el.getAttribute('data-nasa')).then(function (img) {
      var task = !img ? Promise.resolve(false)
        : el.classList.contains('page-hero') ? fillHero(el, img) : fillFigure(el, img);
      return task;
    }).then(function (good) {
      done++; if (good) ok++;
      if (done === slots.length) {
        var n = $('#imageryNote');
        if (n) {
          n.textContent = ok
            ? ok + ' of ' + slots.length + ' images came live from the NASA Image and Video ' +
              'Library. Public domain. NASA does not endorse this site.'
            : 'NASA imagery is unreachable from this network. The pages fall back to the star field.';
        }
      }
    });
  });

  loadPexels();
}

function loadPexels() {
  /* Without PEXELS_API_KEY the function answers 200 and configured:false.
     Remember that for the session so the other pages do not ask again.
     A 200 keeps the missing key out of the console. */
  try { if (sessionStorage.getItem('analog-atlas:pexels') === 'off') return; } catch (e) {}

  function pexelsOff() {
    try { sessionStorage.setItem('analog-atlas:pexels', 'off'); } catch (e) {}
  }

  fetch('/.netlify/functions/pexels?query=' + encodeURIComponent('desert night sky stars'))
    .then(function (r) {
      if (!r.ok) { pexelsOff(); return null; }
      return r.json();
    })
    .then(function (j) {
      if (!j || j.configured === false) { pexelsOff(); return; }
      if (!j.photos || !j.photos.length) return;
      var g = $('#pexelsStrip'); if (!g) return;
      g.hidden = false;
      j.photos.slice(0, 4).forEach(function (p) {
        var fig = document.createElement('figure');
        fig.className = 'shot';
        var im = new Image();
        im.loading = 'lazy'; im.src = p.src; im.alt = p.alt || 'Pexels photograph';
        fig.appendChild(im);
        var cap = document.createElement('figcaption');
        cap.textContent = 'Pexels · ' + (p.photographer || 'unknown');
        fig.appendChild(cap);
        g.appendChild(fig);
      });
    })
    .catch(function () { pexelsOff(); });
}

/* ───────────────────────── wiring ───────────────────────── */

function refresh() {
  var list = filtered();
  drawMarkers(list);
  drawList(list);
  drawTable(list);
  renderLocalList();
  renderWeightReadout();
}

function wireFilters() {
  if (!$('#q')) return;
  ['q', 'fRegion', 'fEnv', 'fTarget', 'fStatus', 'fTier'].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.addEventListener(id === 'q' ? 'input' : 'change', refresh);
  });
  var c = $('#clearFilters');
  if (c) c.addEventListener('click', function () {
    $('#q').value = '';
    ['fRegion', 'fEnv', 'fTarget', 'fStatus', 'fTier'].forEach(function (id) {
      var el = document.getElementById(id); if (el) el.value = '';
    });
    refresh();
  });
}

function wireSorting() {
  $$('#rankTable th').forEach(function (th) {
    th.addEventListener('click', function () {
      var k = th.dataset.sort;
      if (sortKey === k) sortDir = -sortDir;
      else { sortKey = k; sortDir = (['name', 'country', 'env'].indexOf(k) >= 0) ? 1 : -1; }
      drawTable(filtered());
    });
  });
}

function wireDownloads() {
  $$('[data-dl]').forEach(function (el) {
    el.addEventListener('click', function (e) {
      e.preventDefault();
      var fn = DL[el.getAttribute('data-dl')];
      if (fn) fn();
    });
  });
}

function wirePresets() {
  var defaults = {};
  AFI.CRITERIA.forEach(function (c) { defaults[c.key] = c.weight; });
  var map_ = {
    resetWeights: defaults,
    presetBehav: { isolation: .26, environment: .03, duration: .26, eva: .04, comms: .16, closure: .06, ops: .11, science: .08 },
    presetEVA:   { isolation: .08, environment: .18, duration: .06, eva: .27, comms: .10, closure: .05, ops: .21, science: .05 },
    presetGeo:   { isolation: .05, environment: .34, duration: .04, eva: .10, comms: .04, closure: .03, ops: .12, science: .28 }
  };
  Object.keys(map_).forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.addEventListener('click', function () { applyPreset(map_[id]); });
  });
}

/* Open a record straight from a URL like /index.html#hiseas */
function wireHashDeepLink() {
  if (!$('#detail')) return;
  var open = function () {
    var id = decodeURIComponent((window.location.hash || '').replace(/^#/, ''));
    if (id) select(id, true);
  };
  open();
  window.addEventListener('hashchange', open);
}

/* Approved community submissions, served by the API from the Netlify store. */
function loadCommunity() {
  return fetch('/api/submissions', { headers: { accept: 'application/json' } })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (j) {
      if (!j || !Array.isArray(j.sites) || !j.sites.length) return;
      communitySites = j.sites.filter(function (s) {
        return s && typeof s.lat === 'number' && typeof s.lon === 'number' && s.name;
      });
      buildFilters(); refresh(); drawStats();
      var n = $('#communityCount');
      if (n) n.textContent = String(communitySites.length);
    })
    .catch(function () { /* the published dataset still renders */ });
}

function boot() {
  renderDefinition();
  renderCriteria();
  renderTiers();
  renderWeightPanel();
  renderScoreInputs();
  syncWeightLabels();
  buildFilters();
  initMap();
  wireFilters();
  wireSorting();
  wireDownloads();
  wirePresets();
  wireForm();
  prefillFromQuery();
  initPlacePicker();
  refresh();
  drawStats();
  loadImagery();
  wireHashDeepLink();
  loadCommunity();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();

})();
