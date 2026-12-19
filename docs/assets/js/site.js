/* docs.systems42.org: popovers, theme switch, sub navigation. Taken from systems42.org (assets/js/site.js). */
(function () {
  'use strict';
  var doc = document;

  /* ---------- popovers (42 family, more menu) ---------- */
  var popButtons = Array.prototype.slice.call(doc.querySelectorAll('[data-pop]'));
  function closePops(except) {
    popButtons.forEach(function (b) {
      var p = doc.getElementById(b.getAttribute('data-pop'));
      if (!p || p === except) { return; }
      p.hidden = true;
      b.setAttribute('aria-expanded', 'false');
    });
  }
  popButtons.forEach(function (b) {
    var p = doc.getElementById(b.getAttribute('data-pop'));
    if (!p) { return; }
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = p.hidden;
      closePops(p);
      p.hidden = !open;
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) {
        var first = p.querySelector('a, button');
        if (first && e.detail === 0) { first.focus(); }
      }
    });
    p.addEventListener('click', function (e) { e.stopPropagation(); });
  });
  doc.addEventListener('click', function () { closePops(); });

  /* ---------- theme ---------- */
  var root = doc.documentElement;
  function applyTheme(t) {
    if (t === 'light' || t === 'dark') { root.setAttribute('data-theme', t); } else { root.removeAttribute('data-theme'); t = 'auto'; }
    doc.querySelectorAll('[data-theme-set]').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-theme-set') === t ? 'true' : 'false');
    });
    try { if (t === 'auto') { localStorage.removeItem('s42-theme'); } else { localStorage.setItem('s42-theme', t); } } catch (e) {}
  }
  var stored = null;
  try { stored = localStorage.getItem('s42-theme'); } catch (e) {}
  applyTheme(stored || 'auto');
  doc.querySelectorAll('[data-theme-set]').forEach(function (b) {
    b.addEventListener('click', function () { applyTheme(b.getAttribute('data-theme-set')); });
  });

  /* ---------- sub navigation marker ---------- */
  var links = doc.querySelectorAll('.subnav a[href^="#"]');
  if (links.length && 'IntersectionObserver' in window) {
    var map = {};
    links.forEach(function (a) { var el = doc.getElementById(a.getAttribute('href').slice(1)); if (el) { map[el.id] = a; } });
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          links.forEach(function (a) { a.removeAttribute('aria-current'); });
          map[en.target.id].setAttribute('aria-current', 'true');
        }
      });
    }, { rootMargin: '-20% 0px -70% 0px' });
    Object.keys(map).forEach(function (id) { obs.observe(doc.getElementById(id)); });
  }
})();
