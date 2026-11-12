/* Pack 56 — Intelligence artificielle */
(function (FX) {
  'use strict';
  var U = FX.util;

  // Une réponse d'assistant qui s'écrit au fil de l'eau
  FX.register('chat-stream', {
    setup: function (el) {
      el._fxQ = el.dataset.fxQuestion || 'Comment garder mon basilic en forme ?';
      el._fxA = el.dataset.fxAnswer || 'Placez-le au soleil, arrosez dès que la terre sèche en surface, et pincez les fleurs dès qu\'elles apparaissent : il gardera ses feuilles tendres plus longtemps.';
      el.innerHTML = '<p class="fx-cst-q">' + el._fxQ + '</p><p class="fx-cst-a" aria-live="off"></p><button type="button">Arrêter</button><small>Réponse d\'exemple, rédigée à l\'avance</small>';
      el.querySelector('button').addEventListener('click', function () { el._fxStop = true; });
      el._fxRun = function () {
        var a = el.querySelector('.fx-cst-a'), b = el.querySelector('button'), W = el._fxA.split(/(\s+)/), i = 0, id = (el._fxId || 0) + 1; el._fxId = id; el._fxStop = false; a.textContent = ''; a.classList.add('fx-typing'); b.hidden = false;
        (function next() { if (id !== el._fxId) return; if (el._fxStop || i >= W.length) { a.classList.remove('fx-typing'); b.hidden = true; a.setAttribute('aria-live', 'polite'); a.textContent = a.textContent + (el._fxStop && i < W.length ? ' […]' : ''); return; } a.textContent += W.slice(i, i += Math.ceil(U.rand(1, 4))).join(''); setTimeout(next, U.reduced ? 0 : U.rand(40, 140)); })();
      };
      el._fxRun();
    },
    trigger: function (el) { el._fxRun(); }
  });
})(window.FX);
