/* Pack 39 — Beauté */
(function (FX) {
  'use strict';
  var U = FX.util;

  // Trouver sa teinte : clarté et sous-ton, et la teinte la plus proche
  FX.register('shade-match', {
    setup: function (el) {
      var G = (el.dataset.fxItems || '110N:#f3d7c0|120W:#efcfae|210C:#e4bea0|230W:#dcb08a|320N:#c79570|340W:#b98358|420C:#946649|450W:#7a5236|520N:#5e3e2a').split('|').map(function (r) { return r.split(':'); });
      el.innerHTML = '<label>Clarté <input data-k="l" type="range" min="0" max="100" value="40"></label><div class="fx-shm" role="radiogroup" aria-label="Sous-ton"><button type="button" role="radio" data-u="C">Froid</button><button type="button" role="radio" data-u="N" aria-checked="true">Neutre</button><button type="button" role="radio" data-u="W">Chaud</button></div><div class="fx-shm-r" aria-hidden="true"></div><output aria-live="polite"></output>';
      var r = el.querySelector('input'), box = el.querySelector('.fx-shm-r'), o = el.querySelector('output'), u = 'N';
      G.forEach(function (g) { U.make('i', '', box).style.background = g[1]; });
      var go = function () {
        var t = +r.value / 100 * (G.length - 1), best = 0, sc = 1e9;
        G.forEach(function (g, i) { var s = Math.abs(i - t) + (g[0].slice(-1) === u ? 0 : .9); if (s < sc) { sc = s; best = i; } });
        Array.prototype.forEach.call(box.children, function (x, i) { x.classList.toggle('fx-on', i === best); });
        el.style.setProperty('--fx-c', G[best][1]);
        o.innerHTML = 'Teinte conseillée : <b>' + G[best][0] + '</b>';
      };
      el.querySelectorAll('[data-u]').forEach(function (b) { b.addEventListener('click', function () { u = b.dataset.u; el.querySelectorAll('[data-u]').forEach(function (x) { x.setAttribute('aria-checked', x === b); }); go(); }); });
      r.addEventListener('input', go);
      go();
    }
  });
})(window.FX);
