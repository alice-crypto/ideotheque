/* Pack 38 — Mode */
(function (FX) {
  'use strict';
  var U = FX.util;

  // Deux mesures, et la taille qui convient
  FX.register('size-finder', {
    setup: function (el) {
      var T = (el.dataset.fxItems || 'XS:82:66|S:88:72|M:96:80|L:104:88|XL:112:96').split('|').map(function (r) { var p = r.split(':'); return [p[0], +p[1], +p[2]]; });
      el.innerHTML = '<label>Poitrine <b data-a></b><input data-k="a" type="range" min="76" max="120" value="92"></label><label>Taille <b data-b></b><input data-k="b" type="range" min="60" max="104" value="78"></label><div class="fx-szf" aria-hidden="true">' + T.map(function (t) { return '<i>' + t[0] + '</i>'; }).join('') + '</div><output aria-live="polite"></output>';
      var o = el.querySelector('output'), I = el.querySelectorAll('.fx-szf i');
      var go = function () {
        var a = +el.querySelector('[data-k=a]').value, b = +el.querySelector('[data-k=b]').value, k = T.findIndex(function (t) { return a <= t[1] && b <= t[2]; });
        if (k < 0) k = T.length - 1;
        el.querySelector('[data-a]').textContent = a + ' cm'; el.querySelector('[data-b]').textContent = b + ' cm';
        I.forEach(function (x, i) { x.classList.toggle('fx-on', i === k); });
        o.innerHTML = 'Votre taille : <b>' + T[k][0] + '</b>';
      };
      el.addEventListener('input', go);
      go();
    }
  });
})(window.FX);
