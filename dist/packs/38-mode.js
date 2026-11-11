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

  // Un coloris choisi, et les tailles encore disponibles
  FX.register('swatch-stock', {
    setup: function (el) {
      var C = JSON.parse(el.dataset.fxData || '{"Encre":["#1d2b4f",[1,1,0,1,1]],"Brique":["#b4472c",[0,1,1,1,0]],"Sauge":["#8aa58a",[1,1,1,0,0]]}'), S = ['XS', 'S', 'M', 'L', 'XL'];
      el.innerHTML = '<div class="fx-ss3" aria-hidden="true"></div><div class="fx-ss3-c" role="radiogroup" aria-label="Coloris"></div><div class="fx-ss3-s"></div><output aria-live="polite"></output>';
      var sw = el.querySelector('.fx-ss3'), cc = el.querySelector('.fx-ss3-c'), ss = el.querySelector('.fx-ss3-s'), o = el.querySelector('output');
      S.forEach(function (s) { var b = U.make('button', '', ss); b.type = 'button'; b.textContent = s; b.addEventListener('click', function () { ss.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); o.textContent = 'Taille ' + s + ' sélectionnée'; }); });
      Object.keys(C).forEach(function (k, i) {
        var b = U.make('button', '', cc);
        b.type = 'button'; b.setAttribute('role', 'radio'); b.setAttribute('aria-label', k); b.style.background = C[k][0];
        b.addEventListener('click', function () {
          cc.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-checked', x === b); });
          sw.style.background = C[k][0];
          var n = 0;
          ss.querySelectorAll('button').forEach(function (x, j) { x.disabled = !C[k][1][j]; x.setAttribute('aria-pressed', 'false'); if (C[k][1][j]) n++; });
          o.textContent = k + ' : ' + n + ' tailles disponibles';
        });
        if (!i) b.click();
      });
    }
  });
})(window.FX);
