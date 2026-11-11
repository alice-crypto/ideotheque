/* Pack 40 — Sport */
(function (FX) {
  'use strict';
  var U = FX.util;

  // Distance et temps : l'allure par kilomètre et la vitesse
  FX.register('pace-calculator', {
    setup: function (el) {
      el.innerHTML = '<div class="fx-pcx"><label>Distance (km)<input type="number" step=".1" min=".1" value="' + U.num(el, 'fxKm', 10) + '"></label><label>Temps (h:min:s)<input type="text" value="' + (el.dataset.fxTime || '0:52:30') + '"></label></div><output aria-live="polite"></output><div class="fx-pcx-r" aria-hidden="true"><i></i></div>';
      var I = el.querySelectorAll('input'), o = el.querySelector('output');
      var go = function () {
        var km = +I[0].value, p = I[1].value.split(':').map(Number), s = p.reduce(function (a, b) { return a * 60 + (b || 0); }, 0);
        if (!km || !s) { o.textContent = 'Saisie incomplète'; return; }
        var pace = s / km, sp = km / (s / 3600);
        el.style.setProperty('--fx-sp', Math.max(.25, pace / 300) + 's');
        o.innerHTML = '<b>' + Math.floor(pace / 60) + ':' + String(Math.round(pace % 60)).padStart(2, '0') + '</b> /km · ' + sp.toFixed(1).replace('.', ',') + ' km/h';
      };
      el.addEventListener('input', go);
      go();
    }
  });
})(window.FX);
