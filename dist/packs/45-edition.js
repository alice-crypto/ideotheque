/* Pack 45 — Édition */
(function (FX) {
  'use strict';
  var U = FX.util;

  // Un livre en volume qui pivote pour montrer son dos
  FX.register('book-spin', {
    setup: function (el) {
      var t = el.dataset.fxTitle || 'Les Marées lentes', a = el.dataset.fxAuthor || 'Camille Orsel';
      el.style.setProperty('--fx-c', el.dataset.fxColor || '#1f4e79');
      el.innerHTML = '<button type="button" aria-pressed="false" aria-label="Retourner le livre ' + t + '"><div class="fx-bks"><div class="fx-bks-f"><b>' + t + '</b><small>' + a + '</small></div><div class="fx-bks-s"><span>' + t + '</span></div><div class="fx-bks-p"></div><div class="fx-bks-b"></div></div></button><p>' + t + ', ' + a + ' (titre fictif)</p>';
      var b = el.querySelector('button');
      el._fxSpin = function () { var o = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', o); };
      b.addEventListener('click', el._fxSpin);
    },
    trigger: function (el) { el._fxSpin(); }
  });
})(window.FX);
