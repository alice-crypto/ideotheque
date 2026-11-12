/* Pack 48 — Musées */
(function (FX) {
  'use strict';
  var U = FX.util;

  // Un cartel d'œuvre, avec son commentaire
  FX.register('artwork-label', {
    entrance: true,
    setup: function (el) {
      var d = JSON.parse(el.dataset.fxData || '{"titre":"Marée basse au couchant","auteur":"Atelier fictif","date":"vers 1890","tech":"Huile sur toile","dim":"54 × 73 cm","inv":"Inv. 0000.1","com":"Le peintre a laissé la toile apparaître par endroits, pour faire vibrer la lumière sur le sable mouillé."}'), id = 'fxal' + Math.floor(U.rand(1e5, 1e6));
      el.innerHTML = '<b>' + d.auteur + '</b><i>' + d.titre + '</i><span>' + d.date + '</span><span>' + d.tech + ' · ' + d.dim + '</span><small>' + d.inv + ' · notice fictive</small><button type="button" aria-expanded="false" aria-controls="' + id + '">Lire le commentaire</button><p id="' + id + '" hidden>' + d.com + '</p>';
      var b = el.querySelector('button'), p = el.querySelector('p');
      b.addEventListener('click', function () { var o = p.hidden; p.hidden = !o; b.setAttribute('aria-expanded', o); });
    }
  });
})(window.FX);
