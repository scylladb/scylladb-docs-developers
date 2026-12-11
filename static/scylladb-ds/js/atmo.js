/*! ScyllaDB DS — Atmo background (vanilla port of Agora's AtmoBackground.tsx).
 *
 * "Atmospheric" page backdrop: two huge, very soft smoothstep blobs drifting
 * on Lissajous paths + per-pixel film grain, palette per theme. Ships in the
 * DS bundle as js/atmo.js — load it with <script defer> and it self-inits:
 *
 *   <script src="/scylladb-ds/js/atmo.js" defer></script>
 *
 * Conventions (same as the Agora app):
 *   theme        <- <html data-theme>, re-reads on 'scylladb-theme-change'
 *   preference   <- localStorage['scylladb-ds-bg'] = JSON { [theme]: kind };
 *                   kind 'atmo' (the default) draws the shader, anything else
 *                   ('solid', 'depth', …) leaves the theme's own background.
 *   settings     <- tokens/scylladb-backgrounds.json "atmo" (fetched relative
 *                   to this script's own URL; baked-in fallbacks otherwise)
 *   while active -> <html data-atmo> (the bundle CSS makes page fills
 *                   transparent so the canvas shows through)
 *
 * API: window.scyllaAtmo = { kind(), setKind(kind), apply() }
 */
(function () {
  'use strict';

  var BG_KEY = 'scylladb-ds-bg';

  var VERT = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';

  var FRAG = [
    'precision highp float;',
    'uniform vec2 uR;',
    'uniform vec3 uBg,uB1,uB2;',
    'uniform float uNoise,uR1,uR2,uStr,uT;',
    'float random(vec2 coord){',
    '  return fract(sin(dot(coord, vec2(12.9898, 78.233))) * 43758.5453123);',
    '}',
    'void main(){',
    '  vec2 uv = gl_FragCoord.xy / uR;',
    '  vec3 color = uBg;',
    '  float t = uT * 0.28;',
    '  vec2 c1 = vec2(',
    '    0.50 + sin(t * 1.000) * 0.13 + sin(t * 1.618) * 0.05,',
    '    0.48 + cos(t * 0.794) * 0.09 + cos(t * 1.272) * 0.03',
    '  );',
    '  vec2 c2 = vec2(',
    '    0.35 + cos(t * 0.927) * 0.11 + cos(t * 1.414) * 0.04,',
    '    0.55 + sin(t * 1.175) * 0.07 + sin(t * 0.618) * 0.03',
    '  );',
    '  float b1 = smoothstep(uR1, 0.0, distance(uv, c1));',
    '  float b2 = smoothstep(uR2, 0.0, distance(uv, c2));',
    '  vec3 s1 = mix(uB1, uBg, 0.35);',
    '  vec3 s2 = mix(uB2, uBg, 0.35);',
    '  color = mix(color, s1, b1 * uStr);',
    '  color = mix(color, s2, b2 * uStr);',
    '  float grain = random(uv * vec2(1387.13, 947.91)) - 0.5;',
    '  color += grain * uNoise;',
    '  gl_FragColor = vec4(clamp(color, 0.0, 1.0), 1.0);',
    '}',
  ].join('\n');

  // Mirrors scylladb-backgrounds.json "atmo" — used until the fetch lands.
  var FALLBACK = {
    noise: 0.04,
    radius: 0.65,
    radiusRatio: 0.78,
    strength: 0.9,
    themes: {
      scylla: { bg: 'var(--color-gray-900)', blob1: 'var(--color-info-500)', blob2: 'var(--color-primary-400)' },
      dark: { bg: 'var(--color-gray-950)', blob1: 'var(--color-secondary-600)', blob2: 'var(--color-primary-600)' },
      light: { bg: 'var(--color-gray-100)', blob1: 'var(--color-primary-200)', blob2: 'var(--color-secondary-300)' },
    },
  };

  var cfg = FALLBACK;
  var canvas = null;
  var raf = 0;
  var cleanup = null;

  function themeNow() {
    return document.documentElement.getAttribute('data-theme') || 'light';
  }

  function kindFor(theme) {
    try {
      var map = JSON.parse(localStorage.getItem(BG_KEY) || '{}');
      return map[theme] || 'atmo';
    } catch (e) { return 'atmo'; }
  }

  function storeKind(theme, kind) {
    try {
      var map = JSON.parse(localStorage.getItem(BG_KEY) || '{}');
      map[theme] = kind;
      localStorage.setItem(BG_KEY, JSON.stringify(map));
    } catch (e) {}
  }

  // Resolve any CSS color (incl. var(--color-*) tokens) to 0–1 RGB: computed
  // style resolves the var(), a 1×1 canvas normalizes the notation (oklch…).
  function cssToRgb(css) {
    var el = document.createElement('div');
    el.style.color = css;
    document.body.appendChild(el);
    var resolved = getComputedStyle(el).color;
    el.remove();
    var cv = document.createElement('canvas');
    cv.width = cv.height = 1;
    var ctx = cv.getContext('2d', { willReadFrequently: true });
    if (!ctx) return [0, 0, 0];
    ctx.fillStyle = resolved;
    ctx.fillRect(0, 0, 1, 1);
    var d = ctx.getImageData(0, 0, 1, 1).data;
    return [d[0] / 255, d[1] / 255, d[2] / 255];
  }

  function compile(gl, type, src) {
    var sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    return sh;
  }

  function stop() {
    cancelAnimationFrame(raf);
    if (cleanup) { cleanup(); cleanup = null; }
    if (canvas) { canvas.remove(); canvas = null; }
    document.documentElement.removeAttribute('data-atmo');
  }

  function start() {
    stop();
    canvas = document.createElement('canvas');
    canvas.className = 'atmo-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.prepend(canvas);
    document.documentElement.setAttribute('data-atmo', '');

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);
    cleanup = function () { window.removeEventListener('resize', resize); };

    var gl = canvas.getContext('webgl');
    if (!gl) { stop(); return; }

    var prog = gl.createProgram();
    gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    var buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, -1, 1, 1, -1, 1]), gl.STATIC_DRAW);
    var ap = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(ap);
    gl.vertexAttribPointer(ap, 2, gl.FLOAT, false, 0, 0);

    function u(n) { return gl.getUniformLocation(prog, n); }
    var colors = cfg.themes[themeNow()] || FALLBACK.themes.light;
    var bg = cssToRgb(colors.bg);
    var b1 = cssToRgb(colors.blob1);
    var b2 = cssToRgb(colors.blob2);
    var t0 = performance.now();

    function draw(now) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(u('uR'), canvas.width, canvas.height);
      gl.uniform3f(u('uBg'), bg[0], bg[1], bg[2]);
      gl.uniform3f(u('uB1'), b1[0], b1[1], b1[2]);
      gl.uniform3f(u('uB2'), b2[0], b2[1], b2[2]);
      gl.uniform1f(u('uNoise'), cfg.noise);
      gl.uniform1f(u('uR1'), cfg.radius);
      gl.uniform1f(u('uR2'), cfg.radius * cfg.radiusRatio);
      gl.uniform1f(u('uStr'), cfg.strength);
      gl.uniform1f(u('uT'), (now - t0) / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      draw(t0); // one static frame — blobs frozen, grain stays
    } else {
      var loop = function (now) { draw(now); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
    }
  }

  function apply() {
    if (kindFor(themeNow()) === 'atmo') start();
    else stop();
  }

  // Settings from the bundle tokens, located relative to this script's URL
  // (so any mount path — /scylladb-ds/, /agora/ — works).
  var script = document.currentScript;
  var base = script && script.src ? script.src.replace(/\/js\/atmo\.js.*$/, '') : '';
  if (base) {
    fetch(base + '/tokens/scylladb-backgrounds.json')
      .then(function (r) { return r.json(); })
      .then(function (json) {
        if (json && json.atmo) {
          cfg = json.atmo;
          if (canvas) start(); // re-color with real settings
        }
      })
      .catch(function () {});
  }

  window.addEventListener('scylladb-theme-change', apply);

  window.scyllaAtmo = {
    kind: function () { return kindFor(themeNow()); },
    setKind: function (kind) { storeKind(themeNow(), kind); apply(); },
    apply: apply,
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', apply);
  } else {
    apply();
  }
})();
