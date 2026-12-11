// Docs page behaviour: nav tree toggles, rail resize, "On this page" TOC,
// tabs, and the simulation iframes. Markup: layouts/_partials/docs/* and
// layouts/_shortcodes/{tabs,simulation}.html.
(function () {
  'use strict';

  // ── Nav tree: open/close a branch ─────────────────────────────────────
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-nav-toggle]');
    if (!btn) return;
    var panel = document.getElementById(btn.getAttribute('aria-controls'));
    if (!panel) return;
    var open = btn.getAttribute('aria-expanded') !== 'true';
    btn.setAttribute('aria-expanded', String(open));
    btn.classList.toggle('sb-toggle-open', open);
    panel.classList.toggle('sb-children-open', open);
    panel.hidden = !open;
  });

  // ── Rail resize (DS sidebar-resize reference, as on university) ───────
  (function () {
    var KEY = 'dev.rail-w', MIN = 220, MAX = 420;
    var root = document.documentElement;
    var aside = document.querySelector('.uni-rail--left');
    var handle = document.querySelector('[data-rail-resizer]');
    if (!aside || !handle) return;
    function clamp(n) { return Math.min(MAX, Math.max(MIN, n)); }
    try {
      var saved = Number(localStorage.getItem(KEY));
      if (saved >= MIN && saved <= MAX) root.style.setProperty('--learn-rail-w', saved + 'px');
    } catch (err) { /* storage blocked: default width */ }
    var originLeft = 0;
    function onMove(e) { root.style.setProperty('--learn-rail-w', clamp(e.clientX - originLeft) + 'px'); }
    function onUp(e) {
      document.body.classList.remove('is-resizing-sidebar');
      try { localStorage.setItem(KEY, String(clamp(e.clientX - originLeft))); } catch (err) {}
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    }
    handle.addEventListener('pointerdown', function (e) {
      e.preventDefault();
      originLeft = aside.getBoundingClientRect().left;
      document.body.classList.add('is-resizing-sidebar');
      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
    });
    handle.addEventListener('dblclick', function () {
      root.style.removeProperty('--learn-rail-w');
      try { localStorage.removeItem(KEY); } catch (err) {}
    });
    // Keep the current page in view in a long rail.
    var active = aside.querySelector('.sb-active');
    if (active) {
      var r = active.getBoundingClientRect(), a = aside.getBoundingClientRect();
      if (r.bottom > a.bottom) aside.scrollTop += r.top - a.top - a.height / 3;
    }
  })();

  // ── "On this page": built from the article's h2s, with scrollspy ──────
  (function () {
    var toc = document.querySelector('[data-page-toc]');
    if (!toc) return;
    var list = toc.querySelector('.toc-list');
    var heads = Array.prototype.slice.call(document.querySelectorAll('.docs-content h2[id]'))
      .filter(function (h) { return !h.closest('.tab-content[hidden], .footnotes'); });
    if (heads.length < 2) return;
    heads.forEach(function (h) {
      var li = document.createElement('li');
      li.className = 'toc-item';
      var a = document.createElement('a');
      a.className = 'toc-link';
      a.href = '#' + h.id;
      // Heading text without the hover anchor's "#".
      var clone = h.cloneNode(true);
      var anchor = clone.querySelector('.docs-anchor');
      if (anchor) anchor.remove();
      a.textContent = clone.textContent.trim();
      li.appendChild(a);
      list.appendChild(li);
    });
    toc.hidden = false;
    var links = Array.prototype.slice.call(list.querySelectorAll('.toc-link'));
    var visible = new Set();
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) visible.add(e.target.id); else visible.delete(e.target.id);
      });
      var current = heads.find(function (h) { return visible.has(h.id); });
      if (current) links.forEach(function (a) {
        a.classList.toggle('is-active', a.getAttribute('href') === '#' + current.id);
      });
    }, { rootMargin: '0px 0px -70% 0px' });
    heads.forEach(function (h) { observer.observe(h); });
  })();

  // ── Tabs: DS underline tabs, synced by title across the page ──────────
  (function () {
    var KEY = 'dev.tab';
    var sets = Array.prototype.slice.call(document.querySelectorAll('[data-tabs]'));
    if (!sets.length) return;
    function select(set, title) {
      var tabs = set.querySelectorAll('.tab-label');
      var hit = false;
      tabs.forEach(function (t) { if (t.dataset.tabTitle === title) hit = true; });
      if (!hit) return false;
      tabs.forEach(function (t) {
        var on = t.dataset.tabTitle === title;
        t.classList.toggle('active', on);
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        var panel = document.getElementById(t.getAttribute('aria-controls'));
        panel.hidden = !on;
        panel.classList.toggle('active', on);
      });
      return true;
    }
    function selectAll(title) { sets.forEach(function (s) { select(s, title); }); }
    sets.forEach(function (set) {
      set.querySelectorAll('.tab-label').forEach(function (t, i) { t.tabIndex = i === 0 ? 0 : -1; });
      set.addEventListener('click', function (e) {
        var t = e.target.closest('.tab-label');
        if (!t || !set.contains(t)) return;
        var title = t.dataset.tabTitle;
        // Keep the clicked tab where it is while the sets above it change height.
        var before = t.getBoundingClientRect().top;
        selectAll(title);
        window.scrollBy(0, t.getBoundingClientRect().top - before);
        try { localStorage.setItem(KEY, title); } catch (err) {}
      });
      set.addEventListener('keydown', function (e) {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        var tabs = Array.prototype.slice.call(set.querySelectorAll('.tab-label'));
        var i = tabs.indexOf(document.activeElement);
        if (i < 0) return;
        var next = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
        next.focus();
        next.click();
      });
    });
    try {
      var saved = localStorage.getItem(KEY);
      if (saved) selectAll(saved);
    } catch (err) {}
  })();

  // ── Simulations: same-origin iframes that follow the page theme ───────
  (function () {
    var frames = Array.prototype.slice.call(document.querySelectorAll('iframe[data-simulation]'));
    if (!frames.length) return;
    var html = document.documentElement;
    function theme() { return html.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'; }
    function sync(f) {
      try {
        var doc = f.contentDocument;
        if (doc && doc.documentElement) doc.documentElement.setAttribute('data-theme', theme());
      } catch (err) { /* cross-origin: nothing to sync */ }
    }
    frames.forEach(function (f) {
      f.addEventListener('load', function () { sync(f); });
      sync(f);
    });
    new MutationObserver(function () { frames.forEach(sync); })
      .observe(html, { attributes: true, attributeFilter: ['data-theme'] });
  })();
})();
