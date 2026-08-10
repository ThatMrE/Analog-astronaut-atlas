/* ============================================================
   THE ANALOG ATLAS — shared page shell
   Injects the nav and footer on every page and runs the starfield,
   so the seven pages cannot drift apart.
   ============================================================ */
(function () {
'use strict';

var PAGES = [
  { id: 'map',      href: '/index.html',          label: 'Map' },
  { id: 'counts',   href: '/what-counts.html',    label: 'What counts' },
  { id: 'fidelity', href: '/fidelity-index.html', label: 'Fidelity index' },
  { id: 'ranking',  href: '/ranking.html',        label: 'Ranking' },
  { id: 'submit',   href: '/submit.html',         label: 'Submit' },
  { id: 'imagery',  href: '/imagery.html',        label: 'Imagery' },
  { id: 'method',   href: '/method.html',         label: 'Method' }
];

window.ATLAS_PAGES = PAGES;

function esc(s) {
  return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function currentPage() {
  return document.body.getAttribute('data-page') || 'map';
}

function buildNav() {
  var here = currentPage();
  var mount = document.getElementById('shellNav');
  if (!mount) return;

  mount.className = 'nav';
  mount.innerHTML =
    '<div class="nav-in">' +
      '<a class="brand" href="/index.html">🛰️ THE ANALOG <b>ATLAS</b></a>' +
      '<button class="nav-toggle" id="navToggle" aria-expanded="false" aria-controls="navLinks" aria-label="Menu">☰</button>' +
      '<div class="nav-links" id="navLinks">' +
        PAGES.map(function (p) {
          var on = p.id === here;
          return '<a class="navlink' + (on ? ' on' : '') + '" href="' + p.href + '"' +
            (on ? ' aria-current="page"' : '') + '>' + esc(p.label) + '</a>';
        }).join('') +
      '</div>' +
    '</div>';

  var t = document.getElementById('navToggle');
  var links = document.getElementById('navLinks');
  t.addEventListener('click', function () {
    var open = links.classList.toggle('open');
    t.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
}

function buildFooter() {
  var mount = document.getElementById('shellFooter');
  if (!mount) return;

  mount.innerHTML =
    '<div class="wrap">' +
      '<div class="grid grid-4" style="margin-bottom:34px">' +
        '<div><h4>The Analog Atlas</h4>' +
          '<p style="font-size:.85rem">An open, correctable register of the places humanity ' +
          'practises leaving Earth.</p></div>' +
        '<div><h4>Pages</h4><ul>' +
          PAGES.map(function (p) { return '<li><a href="' + p.href + '">' + esc(p.label) + '</a></li>'; }).join('') +
        '</ul></div>' +
        '<div><h4>Data</h4><ul>' +
          '<li><a href="#" data-dl="json">Dataset (JSON)</a></li>' +
          '<li><a href="#" data-dl="geo">GeoJSON</a></li>' +
          '<li><a href="#" data-dl="csv">CSV</a></li>' +
          '<li><a href="/submit.html">Submit a location</a></li>' +
        '</ul></div>' +
        '<div><h4>Credits</h4><ul>' +
          '<li>Map data © OpenStreetMap contributors</li>' +
          '<li>Tiles © CARTO</li>' +
          '<li>Imagery courtesy NASA</li>' +
        '</ul></div>' +
      '</div>' +
      '<p style="font-size:.78rem;color:var(--text-faint);max-width:80ch">' +
        'Not affiliated with NASA, ESA, the Austrian Space Forum, the Mars Society, ' +
        'analogstandards.space or any habitat operator. Fidelity scores are independent ' +
        'editorial assessments. NASA imagery is used under its public-domain media guidelines ' +
        'and its appearance here does not imply endorsement.' +
      '</p>' +
    '</div>';
}

function starfield() {
  var cv = document.getElementById('starfield');
  if (!cv) return;
  var ctx = cv.getContext('2d');
  var stars = [], w = 0, h = 0;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function seed() {
    w = cv.width = window.innerWidth;
    h = cv.height = window.innerHeight;
    var n = Math.min(340, Math.round(w * h / 5200));
    stars = [];
    for (var i = 0; i < n; i++) {
      stars.push({
        x: Math.random() * w, y: Math.random() * h,
        r: Math.random() * 1.25 + 0.25,
        a: Math.random() * 0.6 + 0.15,
        s: Math.random() * 0.012 + 0.003,
        p: Math.random() * Math.PI * 2
      });
    }
  }
  function draw(t) {
    ctx.clearRect(0, 0, w, h);
    for (var i = 0; i < stars.length; i++) {
      var s = stars[i];
      var a = reduce ? s.a : s.a + Math.sin(t * s.s + s.p) * 0.28;
      if (a < 0.04) a = 0.04;
      ctx.beginPath();
      ctx.fillStyle = 'rgba(220,232,255,' + a.toFixed(3) + ')';
      ctx.arc(s.x, s.y, s.r, 0, 6.2832);
      ctx.fill();
    }
    if (!reduce) requestAnimationFrame(draw);
  }
  seed(); requestAnimationFrame(draw);
  var to;
  window.addEventListener('resize', function () {
    clearTimeout(to);
    to = setTimeout(function () { seed(); if (reduce) draw(0); }, 200);
  });
}

function boot() { buildNav(); buildFooter(); starfield(); }

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();

})();
