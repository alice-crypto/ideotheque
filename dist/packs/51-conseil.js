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
})(window.FX);
