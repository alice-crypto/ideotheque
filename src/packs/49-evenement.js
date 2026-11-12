/* Pack 49 — Événements */
(function (FX) {
  'use strict';
  var U = FX.util;

  // Le compte à rebours avant l'ouverture des portes
  FX.register('doors-open', {
    setup: function (el) {
      var at = el.dataset.fxDate ? new Date(el.dataset.fxDate) : new Date(Date.now() + U.num(el, 'fxSeconds', 5400) * 1000), prev = '';
      el.innerHTML = '<small>Ouverture des portes</small><div class="fx-dop" role="timer" aria-live="off"></div><p></p>';
      var d = el.querySelector('.fx-dop'), p = el.querySelector('p');
      var go = function () {
        var l = Math.max(0, Math.ceil((at - Date.now()) / 1000));
        if (!l) { clearInterval(iv); el.classList.add('fx-open'); d.innerHTML = '<b>Portes ouvertes</b>'; p.textContent = 'Bienvenue !'; return; }
        var s = [Math.floor(l / 3600), Math.floor(l / 60) % 60, l % 60].map(function (n) { return String(n).padStart(2, '0'); });
        d.innerHTML = s.map(function (x, i) { return '<span' + (prev && prev[i] !== x ? ' class="fx-tk"' : '') + '>' + x + '</span>'; }).join('<i>:</i>');
        prev = s;
        p.textContent = 'à ' + at.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
        d.setAttribute('aria-label', 'Ouverture dans ' + s[0] + ' h ' + s[1] + ' min');
      };
      var iv = setInterval(go, 1000);
      go();
    }
  });
})(window.FX);
