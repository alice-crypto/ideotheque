/* Pack 44 — Presse */
(function (FX) {
  'use strict';
  var U = FX.util;

  // Un bandeau de dernière minute qui fait défiler les titres urgents
  FX.register('breaking-banner', {
    setup: function (el) {
      var T = (el.dataset.fxItems || '14:05:Le pont de la Ribière rouvre ce soir|13:52:Fortes pluies attendues sur la côte|13:30:Le conseil municipal vote le budget').split('|').map(function (r) { var p = r.split(':'); return [p[0] + ':' + p[1], p.slice(2).join(':')]; }), k = 0;
      el.innerHTML = '<b>Dernière minute</b><div class="fx-bb3" aria-live="polite"><time></time><span></span></div>';
      var t = el.querySelector('time'), s = el.querySelector('span'), box = el.querySelector('.fx-bb3');
      var show = function () { t.textContent = T[k][0]; s.textContent = T[k][1]; box.classList.remove('fx-go'); void box.offsetWidth; box.classList.add('fx-go'); };
      el._fxNext = function () { k = (k + 1) % T.length; show(); };
      show();
      var iv = setInterval(function () { if (!el.matches(':hover, :focus-within') && !U.reduced) el._fxNext(); }, U.num(el, 'fxEvery', 4000));
    },
    trigger: function (el) { el._fxNext(); }
  });
})(window.FX);
