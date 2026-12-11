// Copy-to-clipboard for fenced code blocks.
// Markup comes from layouts/_markup/render-codeblock.html:
// DS .code-block > .highlight > pre > code + button.code-copy[data-copy-code].
(function () {
  'use strict';

  function flash(btn) {
    var icon = btn.querySelector('span');
    if (icon) icon.className = 'icon-check';
    btn.classList.add('is-copied');
    clearTimeout(btn._copyTimer);
    btn._copyTimer = setTimeout(function () {
      if (icon) icon.className = 'icon-copy';
      btn.classList.remove('is-copied');
    }, 2000);
  }

  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-copy-code]');
    if (!btn) return;
    var block = btn.closest('.code-block');
    var code = block && block.querySelector('pre code');
    if (!code) return;
    var text = code.innerText.replace(/\n$/, '');
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { flash(btn); });
    } else {
      // Plain-http fallback: select the code so a manual copy still works.
      var range = document.createRange();
      range.selectNodeContents(code);
      var sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      try {
        if (document.execCommand('copy')) flash(btn);
      } catch (err) { /* selection stays for manual copy */ }
    }
  });
})();
