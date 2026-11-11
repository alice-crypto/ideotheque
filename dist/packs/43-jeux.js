/* Pack 43 — Jeux */
(function (FX) {
  'use strict';
  var U = FX.util;

  // Lancer deux dés : ils roulent, puis s'arrêtent sur leur face
  FX.register('dice-roll', {
    setup: function (el) {
      var n = U.num(el, 'fxDice', 2), P = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
      var box = U.make('div', 'fx-dr4', el), b = U.make('button', '', el), o = U.make('output', '', el);
      o.setAttribute('aria-live', 'polite');
      for (var i = 0; i < n; i++) { var d = U.make('div', '', box); for (var k = 0; k < 9; k++) U.make('i', '', d); }
      var face = function (d, v) { Array.prototype.forEach.call(d.children, function (x, k) { x.classList.toggle('fx-on', P[v].indexOf(k) >= 0); }); };
      b.type = 'button'; b.textContent = 'Lancer';
      el._fxRoll = function () {
        var D = box.children, s = 0, V = [];
        Array.prototype.forEach.call(D, function (d) { var v = 1 + Math.floor(Math.random() * 6); V.push(v); s += v; d.classList.remove('fx-go'); void d.offsetWidth; d.classList.add('fx-go'); var t = 0; var iv = setInterval(function () { face(d, 1 + Math.floor(Math.random() * 6)); if (++t > 6 || U.reduced) { clearInterval(iv); face(d, v); } }, 70); });
        setTimeout(function () { o.textContent = V.join(' + ') + ' = ' + s; }, U.reduced ? 0 : 520);
      };
      b.addEventListener('click', el._fxRoll);
      Array.prototype.forEach.call(box.children, function (d) { face(d, 6); });
    },
    trigger: function (el) { el._fxRoll(); }
  });
})(window.FX);
