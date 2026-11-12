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

  // Combien rapporte un investissement, et en combien de temps ?
  FX.register('roi-calc', {
    setup: function (el) {
      el.innerHTML = '<label>Investissement <input type="number" min="0" step="500" value="' + U.num(el, 'fxCost', 12000) + '"> €</label><label>Gain mensuel <input type="number" min="0" step="100" value="' + U.num(el, 'fxGain', 1500) + '"> €</label><div class="fx-roi"><svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true"><line x1="0" y1="20" x2="100" y2="20"/><path/></svg></div><p aria-live="polite"></p>';
      var I = el.querySelectorAll('input'), path = el.querySelector('svg path'), p = el.querySelector('p');
      var run = function () {
        var c = +I[0].value, g = +I[1].value, m = g ? c / g : Infinity, y = g * 12 - c, roi = c ? y / c * 100 : 0, H = 24, pts = [];
        for (var i = 0; i <= H; i++) pts.push((i / H * 100).toFixed(1) + ' ' + (20 - U.clamp((g * i - c) / Math.max(c, 1) * 18, -19, 19)).toFixed(1));
        path.setAttribute('d', 'M' + pts.join('L'));
        p.innerHTML = isFinite(m) ? 'Rentabilisé en <b>' + Math.ceil(m) + ' mois</b> · retour sur un an : <b>' + Math.round(roi) + ' %</b>' : 'Sans gain, pas de retour.';
        el.classList.toggle('fx-neg', roi < 0);
      };
      I.forEach(function (x) { x.addEventListener('input', run); });
      run();
    }
  });

  // Un indicateur clé, son évolution et sa tendance
  FX.register('kpi-delta', {
    entrance: true,
    setup: function (el) {
      var K = (el.dataset.fxItems || 'Chiffre d\'affaires:184000:162000:€:1|Délai moyen:4.2:5.1: j:-1|Satisfaction:86:88: %:1').split('|').map(function (r) { var p = r.split(':'); return [p[0], +p[1], +p[2], p[3], +p[4]]; });
      el.innerHTML = K.map(function (k, i) { var d = (k[1] - k[2]) / k[2] * 100, good = d * k[4] >= 0, pts = []; for (var j = 0; j < 8; j++) pts.push((j / 7 * 60).toFixed(0) + ' ' + (18 - (k[2] + (k[1] - k[2]) * j / 7 + Math.sin(j * 1.7 + i) * Math.abs(k[1] - k[2]) * .25 - Math.min(k[1], k[2])) / (Math.abs(k[1] - k[2]) * 1.6 || 1) * 14).toFixed(1)); return '<div style="--fx-i:' + i + '" class="' + (good ? 'fx-good' : 'fx-bad') + '"><span>' + k[0] + '</span><b>' + k[1].toLocaleString('fr-FR') + k[3] + '</b><em>' + (d >= 0 ? '▲ +' : '▼ ') + d.toFixed(1).replace('.', ',') + ' %</em><svg viewBox="0 0 60 20" aria-hidden="true"><path d="M' + pts.join('L') + '" pathLength="1"/></svg></div>'; }).join('') + '<small>Par rapport au mois précédent · données fictives</small>';
    }
  });

  // Un organigramme dépliable
  FX.register('org-chart', {
    setup: function (el) {
      var T = JSON.parse(el.dataset.fxData || '["Direction",[["Commercial",["Ventes","Partenariats"]],["Produit",["Design","Développement"]],["Opérations",["Logistique"]]]]');
      var h = '<div class="fx-orc"><b class="fx-orc-r">' + T[0] + '</b><ul>';
      T[1].forEach(function (t, i) { h += '<li style="--fx-i:' + i + '"><button type="button" aria-expanded="false">' + t[0] + ' <small>(' + t[1].length + ')</small></button><ul hidden>' + t[1].map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></li>'; });
      el.innerHTML = h + '</ul></div><small>Organisation fictive</small>';
      el.querySelectorAll('button').forEach(function (b) { b.addEventListener('click', function () { var u = b.nextElementSibling, o = u.hidden; u.hidden = !o; b.setAttribute('aria-expanded', o); }); });
    }
  });
})(window.FX);
