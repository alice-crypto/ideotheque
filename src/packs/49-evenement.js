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

  // Choisir sa zone sur le plan de la salle
  FX.register('arena-zones', {
    setup: function (el) {
      var Z = [['Fosse', 'M30 22h40v24H30Z', 45, true], ['Gradin gauche', 'M6 14h20v44H6Z', 38, true], ['Gradin droit', 'M74 14h20v44H74Z', 38, false], ['Balcon', 'M10 62h80v10H10Z', 25, true]];
      el.innerHTML = '<svg viewBox="0 0 100 76" aria-hidden="true"><rect x="28" y="2" width="44" height="12" rx="2" class="fx-azn-s"/><text x="50" y="10">Scène</text>' + Z.map(function (z, i) { return '<path d="' + z[1] + '" data-i="' + i + '" class="' + (z[3] ? '' : 'fx-off') + '"/>'; }).join('') + '</svg><div class="fx-azn" role="radiogroup" aria-label="Zone"></div><p aria-live="polite">Choisissez une zone · tarifs fictifs</p>';
      var g = el.querySelector('.fx-azn'), p = el.querySelector('p'), P = el.querySelectorAll('svg path');
      Z.forEach(function (z, i) {
        var b = U.make('button', '', g); b.type = 'button'; b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', 'false'); b.disabled = !z[3];
        b.innerHTML = z[0] + ' <b>' + (z[3] ? z[2] + ' €' : 'Complet') + '</b>';
        var pick = function () { if (!z[3]) return; g.querySelectorAll('button').forEach(function (x, j) { x.setAttribute('aria-checked', j === i); }); P.forEach(function (x, j) { x.classList.toggle('fx-on', j === i); }); p.innerHTML = '<b>' + z[0] + '</b> · ' + z[2] + ' € la place'; };
        b.addEventListener('click', pick); P[i].addEventListener('click', pick);
      });
    }
  });
})(window.FX);
