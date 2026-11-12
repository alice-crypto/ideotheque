/* Pack 52 — Ressources humaines */
(function (FX) {
  'use strict';
  var U = FX.util;

  // Une offre d'emploi claire, salaire compris
  FX.register('job-offer', {
    entrance: true,
    setup: function (el) {
      var d = JSON.parse(el.dataset.fxData || '{"titre":"Développeur ou développeuse web","boite":"Atelier Numérique (fictif)","salaire":"42 – 48 k€ brut/an","lieu":"Nantes","rythme":"2 jours de télétravail","contrat":"CDI","missions":["Faire évoluer notre site de réservation","Relire le code de l\'équipe","Améliorer l\'accessibilité"]}'), id = 'fxjo' + Math.floor(U.rand(1e5, 1e6));
      el.innerHTML = '<small>' + d.boite + '</small><b>' + d.titre + '</b><div class="fx-job">' + [d.contrat, d.lieu, d.rythme].map(function (t, i) { return '<span style="--fx-i:' + i + '">' + t + '</span>'; }).join('') + '</div><strong>' + d.salaire + '</strong><button type="button" aria-expanded="false" aria-controls="' + id + '">Voir les missions</button><ul id="' + id + '" hidden>' + d.missions.map(function (m) { return '<li>' + m + '</li>'; }).join('') + '</ul><a href="#">Postuler</a>';
      var b = el.querySelector('button'), u = el.querySelector('ul');
      b.addEventListener('click', function () { var o = u.hidden; u.hidden = !o; b.setAttribute('aria-expanded', o); });
    }
  });
})(window.FX);
