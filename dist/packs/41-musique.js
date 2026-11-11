/* Pack 41 — Musique */
(function (FX) {
  'use strict';
  var U = FX.util;

  // Un vinyle qui démarre et s'arrête comme une vraie platine
  FX.register('vinyl-spin', {
    setup: function (el) {
      el.innerHTML = '<div class="fx-vs" aria-hidden="true"><i class="d"><u></u></i><i class="a"></i></div><button type="button" aria-pressed="false">Lecture</button>';
      var b = el.querySelector('button');
      el._fxA = 0; el._fxV = 0; el._fxOn = false;
      b.addEventListener('click', function () { el._fxOn = !el._fxOn; b.setAttribute('aria-pressed', el._fxOn); b.textContent = el._fxOn ? 'Pause' : 'Lecture'; el.classList.toggle('fx-on', el._fxOn); });
    },
    tick: function (el, dt) {
      var target = el._fxOn ? 200 : 0;
      el._fxV += (target - el._fxV) * Math.min(1, dt * 2.2);
      el._fxA = (el._fxA + el._fxV * dt) % 360;
      el.style.setProperty('--fx-a', el._fxA.toFixed(1) + 'deg');
    },
    trigger: function (el) { el.querySelector('button').click(); }
  });
})(window.FX);
