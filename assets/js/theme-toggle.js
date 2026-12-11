// DS theme switching — the canonical ".appearance" menu convention
// (Agora: get-component theme-switcher).
//   preference  -> localStorage['scylladb-ds-theme'] (light | dark | system)
//   resolved    -> <html data-theme> (always concrete; set pre-paint by
//                  head/theme-init.html so there is no flash)
//   change ping -> window event 'scylladb-theme-change'
// University offers Light / Dark / System — the scylla theme is temporarily
// hidden (visual bugs; restore it in PREFS/ICONS + resolve() + the topnav row
// + head/theme-init.html once polished). No Full-width row and no background
// rows — the page backdrop is baked into the theme. Markup lives in
// layouts/_partials/topnav.html; this script owns open/close, radio sync,
// persistence and OS-follow.
(function () {
  'use strict';
  var KEY = 'scylladb-ds-theme';
  var PREFS = ['light', 'dark', 'system'];
  var ICONS = { light: 'icon-sun', dark: 'icon-moon', system: 'icon-monitor' };
  var root = document.documentElement;
  var mql = window.matchMedia('(prefers-color-scheme: dark)');

  function getPref() {
    var pref = null;
    try { pref = localStorage.getItem(KEY); } catch (e) {}
    return PREFS.indexOf(pref) !== -1 ? pref : 'system';
  }
  function resolve(pref) {
    if (pref === 'light' || pref === 'dark') return pref;
    return mql.matches ? 'dark' : 'light';
  }
  // A stored pref no longer offered (e.g. 'scylla' picked while it was live)
  // falls back to 'system' — rewrite storage so it can't resurface.
  try {
    var stored = localStorage.getItem(KEY);
    if (stored !== null && PREFS.indexOf(stored) === -1) {
      localStorage.setItem(KEY, 'system');
    }
  } catch (e) {}
  function setTheme(pref) {
    root.setAttribute('data-theme', resolve(pref));
    try {
      localStorage.setItem(KEY, pref);
      localStorage.removeItem('color-theme'); // drop the legacy key
    } catch (e) {}
    window.dispatchEvent(new Event('scylladb-theme-change'));
  }

  // Follow the OS while the preference is (or defaults to) "system".
  mql.addEventListener('change', function () {
    if (getPref() === 'system') {
      root.setAttribute('data-theme', resolve('system'));
      window.dispatchEvent(new Event('scylladb-theme-change'));
    }
  });

  function init() {
    document.querySelectorAll('.appearance').forEach(function (menu) {
      var btn = menu.querySelector('[data-appearance-btn]');
      var panel = menu.querySelector('.appearance-menu');
      var icon = menu.querySelector('[data-appearance-icon]');
      var items = menu.querySelectorAll('[data-theme-pref]');
      if (!btn || !panel) return;

      function sync() {
        var pref = getPref();
        items.forEach(function (item) {
          var active = item.getAttribute('data-theme-pref') === pref;
          item.classList.toggle('dropdown-item--active', active);
          item.setAttribute('aria-checked', active ? 'true' : 'false');
          var check = item.querySelector('.appearance-check');
          if (check) check.hidden = !active;
        });
        if (icon) icon.className = ICONS[pref] || ICONS.system;
      }
      function setOpen(open) {
        panel.hidden = !open;
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      }

      btn.addEventListener('click', function () { setOpen(panel.hidden); });
      document.addEventListener('mousedown', function (e) {
        if (!panel.hidden && !menu.contains(e.target)) setOpen(false);
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && !panel.hidden) { setOpen(false); btn.focus(); }
      });
      items.forEach(function (item) {
        item.addEventListener('click', function () {
          setTheme(item.getAttribute('data-theme-pref'));
          sync();
          setOpen(false);
        });
      });
      sync();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
