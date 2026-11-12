/* Pack 51 — Conseil */
(function (FX) {
  'use strict';
  var U = FX.util;

  // Une matrice forces, faiblesses, opportunités, menaces
  FX.register('swot-grid', {
    entrance: true,
    setup: function (el) {
      var Q = JSON.parse(el.dataset.fxData || '[["Forces","Équipe soudée|Clients fidèles"],["Faiblesses","Site vieillissant|Peu de données"],["Opportunités","Tourisme en hausse|Aides régionales"],["Menaces","Nouveau concurrent|Coût de l\'énergie"]]'), C = ['#2eaf63', '#e8930c', '#2d6fd2', '#d0261c'];
      el.innerHTML = Q.map(function (q, i) { return '<section style="--fx-c:' + C[i] + ';--fx-i:' + i + '"><h4>' + q[0] + '</h4><ul>' + q[1].split('|').map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></section>'; }).join('');
    }
  });

  // Un escalier de maturité : où en est-on, quelle marche ensuite ?
  FX.register('maturity-steps', {
    entrance: true,
    setup: function (el) {
      var S = (el.dataset.fxItems || 'Initial|Reproductible|Défini|Piloté|Optimisé').split('|'), k = U.num(el, 'fxLevel', 3), N = (el.dataset.fxNext || 'Mesurer les résultats de chaque processus|Mettre en place des indicateurs partagés|Améliorer en continu à partir des mesures|Partager les bonnes pratiques|Maintenir le niveau').split('|');
      el.innerHTML = '<div class="fx-mts">' + S.map(function (s, i) { return '<div class="' + (i < k ? 'fx-on' : '') + (i === k - 1 ? ' fx-cur' : '') + '" style="--fx-i:' + i + ';--fx-h:' + (i + 1) * 18 + 'px"><span>' + s + '</span></div>'; }).join('') + '</div><p>Niveau <b>' + k + ' / ' + S.length + '</b> · prochaine marche : ' + N[k - 1] + '</p>';
    }
  });
})(window.FX);
