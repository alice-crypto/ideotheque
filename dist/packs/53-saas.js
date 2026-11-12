/* Pack 53 — Logiciels en ligne */
(function (FX) {
  'use strict';
  var U = FX.util;

  // Le prix selon le nombre d'utilisateurs, palier par palier
  FX.register('seat-pricing', {
    setup: function (el) {
      var T = [[1, 12], [10, 10], [50, 8]];
      el.innerHTML = '<label>Utilisateurs <input type="range" min="1" max="100" value="' + U.num(el, 'fxSeats', 12) + '"> <b></b></label><div class="fx-stp">' + T.map(function (t, i) { return '<span data-i="' + i + '">dès ' + t[0] + ' · ' + t[1] + ' €</span>'; }).join('') + '</div><p aria-live="polite"></p><small>Par utilisateur et par mois, hors taxes · tarifs fictifs</small>';
      var r = el.querySelector('input'), b = el.querySelector('label b'), S = el.querySelectorAll('.fx-stp span'), p = el.querySelector('p'), last = 0;
      var run = function () { var n = +r.value, k = 0; T.forEach(function (t, i) { if (n >= t[0]) k = i; }); var tot = n * T[k][1]; b.textContent = n; S.forEach(function (s, i) { s.classList.toggle('fx-on', i === k); }); p.innerHTML = '<strong>' + tot.toLocaleString('fr-FR') + ' €</strong> / mois'; if (k !== last) { p.classList.remove('fx-go'); void p.offsetWidth; p.classList.add('fx-go'); last = k; } };
      r.addEventListener('input', run);
      run();
    }
  });
})(window.FX);
