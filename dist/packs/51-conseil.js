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

  // Une matrice des responsabilités, vérifiée en direct
  FX.register('raci-matrix', {
    setup: function (el) {
      var P = ['Lou', 'Noé', 'Sami'], T = JSON.parse(el.dataset.fxData || '[["Cadrage","ARC"],["Maquettes","CRI"],["Développement","IAR"],["Recette","AC "]]'), R = ['', 'R', 'A', 'C', 'I'], N = { R: 'Réalise', A: 'Approuve', C: 'Consulté', I: 'Informé', '': 'aucun rôle' };
      var h = '<table><thead><tr><th></th>' + P.map(function (p) { return '<th>' + p + '</th>'; }).join('') + '</tr></thead><tbody>';
      T.forEach(function (t, i) { h += '<tr><th>' + t[0] + '</th>' + P.map(function (p, j) { var v = (t[1][j] || '').trim(); return '<td><button type="button" data-v="' + v + '" aria-label="' + t[0] + ', ' + p + ' : ' + N[v] + '">' + v + '</button></td>'; }).join('') + '</tr>'; });
      el.innerHTML = h + '</tbody></table><p aria-live="polite"></p>';
      var p = el.querySelector('p');
      var check = function () { var bad = []; el.querySelectorAll('tbody tr').forEach(function (tr) { var a = tr.querySelectorAll('[data-v="A"]').length; tr.classList.toggle('fx-bad', a !== 1); if (a !== 1) bad.push(tr.firstChild.textContent); }); p.textContent = bad.length ? '⚠ Un seul « A » par tâche : ' + bad.join(', ') : '✓ Chaque tâche a un seul responsable final.'; el.classList.toggle('fx-err', !!bad.length); };
      el.querySelectorAll('td button').forEach(function (b) { b.addEventListener('click', function () { var v = R[(R.indexOf(b.dataset.v) + 1) % R.length], tr = b.closest('tr'), j = [].indexOf.call(tr.querySelectorAll('button'), b); b.dataset.v = v; b.textContent = v; b.setAttribute('aria-label', tr.firstChild.textContent + ', ' + P[j] + ' : ' + N[v]); b.classList.remove('fx-go'); void b.offsetWidth; b.classList.add('fx-go'); check(); }); });
      check();
    }
  });

  // Une feuille de route par couloirs et trimestres
  FX.register('roadmap-lanes', {
    entrance: true,
    setup: function (el) {
      var Q = ['T1', 'T2', 'T3', 'T4'], L = JSON.parse(el.dataset.fxData || '[["Produit",[[0,2,"Nouveau site"],[2,2,"Appli mobile"]]],["Données",[[1,2,"Tableau de bord"]]],["Équipe",[[0,1,"Recrutement"],[3,1,"Formation"]]]]'), now = U.num(el, 'fxNow', 1), k = 0;
      el.innerHTML = '<div class="fx-rml"><span></span>' + Q.map(function (q, i) { return '<b class="' + (i === now ? 'fx-now' : '') + '">' + q + '</b>'; }).join('') + L.map(function (l) { return '<span>' + l[0] + '</span><div>' + l[1].map(function (x) { return '<i style="grid-column:' + (x[0] + 1) + ' / span ' + x[1] + ';--fx-i:' + (k++) + '">' + x[2] + '</i>'; }).join('') + '</div>'; }).join('') + '</div><small>Feuille de route fictive</small>';
    }
  });

  // Une matrice des risques : probabilité × impact
  FX.register('risk-matrix', {
    entrance: true,
    setup: function (el) {
      var R = (el.dataset.fxItems || 'R1:Panne serveur:2:4|R2:Départ clé:3:3|R3:Retard fournisseur:4:2|R4:Fuite de données:1:5|R5:Hausse des coûts:4:4').split('|').map(function (r) { return r.split(':'); }), h = '';
      for (var y = 5; y >= 1; y--) for (var x = 1; x <= 5; x++) { var s = x * y; h += '<i class="fx-rk' + (s >= 15 ? 3 : s >= 8 ? 2 : 1) + '"></i>'; }
      el.innerHTML = '<div class="fx-rkm"><div class="fx-rkm-g">' + h + R.map(function (r, i) { return '<button type="button" style="--fx-x:' + r[2] + ';--fx-y:' + r[3] + ';--fx-i:' + i + '" aria-label="' + r[0] + ' ' + r[1] + ', probabilité ' + r[2] + ', impact ' + r[3] + '">' + r[0] + '</button>'; }).join('') + '</div><span class="fx-rkm-y">Impact</span><span class="fx-rkm-x">Probabilité</span></div><output aria-live="polite">Touchez un risque</output>';
      var o = el.querySelector('output');
      el.querySelectorAll('.fx-rkm-g button').forEach(function (b, i) { b.addEventListener('click', function () { var r = R[i], s = r[2] * r[3]; o.innerHTML = '<b>' + r[0] + '</b> ' + r[1] + ' · criticité ' + s + ' (' + (s >= 15 ? 'élevée' : s >= 8 ? 'moyenne' : 'faible') + ')'; }); });
    }
  });

  // Une carte des parties prenantes : influence × intérêt
  FX.register('stakeholder-map', {
    setup: function (el) {
      var Q = [['Surveiller', 'faible influence, faible intérêt'], ['Informer', 'faible influence, fort intérêt'], ['Satisfaire', 'forte influence, faible intérêt'], ['Impliquer', 'forte influence, fort intérêt']], S = (el.dataset.fxItems || 'Élus:3|Riverains:1|Commerçants:3|Presse:2|Agents:1').split('|').map(function (r) { var p = r.split(':'); return [p[0], +p[1]]; });
      el.innerHTML = '<div class="fx-skm">' + [2, 3, 0, 1].map(function (q) { return '<div data-q="' + q + '"><b>' + Q[q][0] + '</b></div>'; }).join('') + '</div><p aria-live="polite">Touchez une partie prenante pour la déplacer</p>';
      var p = el.querySelector('p');
      var place = function (s, b) { el.querySelector('[data-q="' + s[1] + '"]').appendChild(b); b.setAttribute('aria-label', s[0] + ' : ' + Q[s[1]][0].toLowerCase() + ' (' + Q[s[1]][1] + ')'); };
      S.forEach(function (s) { var b = document.createElement('button'); b.type = 'button'; b.textContent = s[0]; place(s, b); b.addEventListener('click', function () { s[1] = (s[1] + 1) % 4; b.classList.remove('fx-go'); void b.offsetWidth; b.classList.add('fx-go'); place(s, b); b.focus(); p.innerHTML = '<b>' + s[0] + '</b> → ' + Q[s[1]][0] + ' (' + Q[s[1]][1] + ')'; }); });
    }
  });

  // Une grille de cohortes : combien de clients restent, mois après mois ?
  FX.register('cohort-grid', {
    entrance: true,
    setup: function (el) {
      var C = JSON.parse(el.dataset.fxData || '[["Janv.",[100,62,48,41,37]],["Févr.",[100,58,45,39]],["Mars",[100,66,52]],["Avril",[100,70]],["Mai",[100]]]'), k = 0;
      el.innerHTML = '<table><caption>Clients restants (%) · données fictives</caption><tr><th></th>' + C[0][1].map(function (v, i) { return '<th>M' + i + '</th>'; }).join('') + '</tr>' + C.map(function (c) { return '<tr><th>' + c[0] + '</th>' + c[1].map(function (v) { return '<td style="--fx-v:' + v / 100 + ';--fx-i:' + (k++) + ';color:' + (v >= 45 ? '#fff' : '#1b1b1b') + '">' + v + '</td>'; }).join('') + '</tr>'; }).join('') + '</table>';
    }
  });

  // Un diagramme de Pareto : quelles causes font l'essentiel ?
  FX.register('pareto-chart', {
    entrance: true,
    setup: function (el) {
      var D = (el.dataset.fxItems || 'Retards livraison:48|Erreurs de facture:27|Produit abîmé:14|Mauvaise taille:7|Autre:4').split('|').map(function (r) { var p = r.split(':'); return [p[0], +p[1]]; }).sort(function (a, b) { return b[1] - a[1]; }), T = D.reduce(function (a, d) { return a + d[1]; }, 0), M = D[0][1], c = 0, n = D.length, pts = [], k = 0;
      D.forEach(function (d, i) { c += d[1]; pts.push(((i + .5) / n * 100).toFixed(1) + ' ' + (60 - c / T * 58).toFixed(1)); if (c / T <= .8 || !k) k = i + 1; });
      el.innerHTML = '<svg viewBox="0 0 100 62" preserveAspectRatio="none" aria-hidden="true">' + D.map(function (d, i) { return '<rect x="' + (i / n * 100 + 2) + '" width="' + (100 / n - 4) + '" y="' + (60 - d[1] / M * 50) + '" height="' + d[1] / M * 50 + '" class="' + (i < k ? 'fx-key' : '') + '" style="--fx-i:' + i + '"/>'; }).join('') + '<line x1="0" x2="100" y1="' + (60 - .8 * 58) + '" y2="' + (60 - .8 * 58) + '"/><path d="M' + pts.join('L') + '" pathLength="1"/></svg><ol>' + D.map(function (d, i) { return '<li class="' + (i < k ? 'fx-key' : '') + '">' + d[0] + ' <b>' + Math.round(d[1] / T * 100) + ' %</b></li>'; }).join('') + '</ol><p>' + k + ' cause' + (k > 1 ? 's' : '') + ' sur ' + n + ' font environ 80 % des réclamations (données fictives).</p>';
    }
  });

  // Un arbre de décision, question après question
  FX.register('decision-tree', {
    setup: function (el) {
      var T = JSON.parse(el.dataset.fxData || '{"q":"Avez-vous plus de 10 salariés ?","o":{"Oui":{"q":"Avez-vous un service informatique ?","o":{"Oui":{"r":"Audit de sécurité approfondi"},"Non":{"r":"Accompagnement complet"}}},"Non":{"q":"Vendez-vous en ligne ?","o":{"Oui":{"r":"Pack boutique en ligne"},"Non":{"r":"Diagnostic express"}}}}}'), path = [];
      var draw = function (n) {
        var h = '<ol class="fx-dtr-p">' + path.map(function (p) { return '<li>' + p[0] + ' <b>' + p[1] + '</b></li>'; }).join('') + '</ol>';
        if (n.r) h += '<div class="fx-dtr-r"><small>Recommandation</small><b>' + n.r + '</b><button type="button">Recommencer</button></div>';
        else h += '<div class="fx-dtr-q"><p>' + n.q + '</p>' + Object.keys(n.o).map(function (k) { return '<button type="button" data-k="' + k + '">' + k + '</button>'; }).join('') + '</div>';
        el.innerHTML = h;
        el.querySelectorAll('[data-k]').forEach(function (b) { b.addEventListener('click', function () { path.push([n.q, b.dataset.k]); draw(n.o[b.dataset.k]); el.querySelector('button').focus(); }); });
        var r = el.querySelector('.fx-dtr-r button'); if (r) r.addEventListener('click', function () { path = []; draw(T); });
      };
      el.setAttribute('aria-live', 'polite');
      draw(T);
    }
  });

  // Des post-it qui se regroupent par thème
  FX.register('sticky-cluster', {
    setup: function (el) {
      var N = (el.dataset.fxItems || 'Prix:Trop cher|Délai:Livraison lente|Prix:Frais cachés|Service:Hotline aimable|Délai:Retard d\'une semaine|Service:Réponse rapide|Prix:Promo appréciée').split('|').map(function (r) { return r.split(':'); }), C = { Prix: '#ffe066', 'Délai': '#ffb3c1', Service: '#b9f0c9' }, grouped = false;
      el.innerHTML = '<div class="fx-stk"></div><button type="button" aria-pressed="false">Regrouper par thème</button>';
      var box = el.querySelector('.fx-stk'), b = el.querySelector('button');
      var notes = N.map(function (n) { var d = U.make('p', '', box); d.textContent = n[1]; d.style.background = C[n[0]] || '#fff'; d.dataset.t = n[0]; return d; });
      var lay = function () {
        var W = box.clientWidth, H = box.clientHeight, T = Object.keys(C), cnt = {};
        notes.forEach(function (d, i) { var x, y, r; if (grouped) { var t = T.indexOf(d.dataset.t), k = cnt[t] = (cnt[t] || 0) + 1; x = t * (W / T.length) + 4; y = (k - 1) * 30 + 16; r = U.rand(-3, 3); } else { x = (i * 67) % (W - 70); y = (i * 41) % (H - 34); r = U.rand(-8, 8); } d.style.transform = 'translate(' + x + 'px,' + y + 'px) rotate(' + r + 'deg)'; });
        box.classList.toggle('fx-grp', grouped);
      };
      b.addEventListener('click', function () { grouped = !grouped; b.setAttribute('aria-pressed', grouped); b.textContent = grouped ? 'Remélanger' : 'Regrouper par thème'; lay(); });
      U.onResize(lay);
      lay();
    }
  });

  // Se comparer à la moyenne de son secteur
  FX.register('benchmark-bars', {
    entrance: true,
    setup: function (el) {
      var D = (el.dataset.fxItems || 'Satisfaction client:82:74|Délai de réponse:65:78|Part du numérique:40:55|Fidélisation:71:66').split('|').map(function (r) { var p = r.split(':'); return [p[0], +p[1], +p[2]]; });
      el.innerHTML = D.map(function (d, i) { var e = d[1] - d[2]; return '<div style="--fx-v:' + d[1] / 100 + ';--fx-m:' + d[2] / 100 + ';--fx-i:' + i + '" class="' + (e >= 0 ? 'fx-up' : 'fx-dn') + '"><span>' + d[0] + '</span><i><b></b></i><em>' + (e >= 0 ? '+' : '') + e + '</em></div>'; }).join('') + '<small><b>|</b> moyenne du secteur · données fictives</small>';
    }
  });

  // Un objectif et ses résultats clés, avec leur avancement
  FX.register('okr-progress', {
    entrance: true,
    setup: function (el) {
      var O = el.dataset.fxObjective || 'Rendre le service client irréprochable', K = (el.dataset.fxItems || 'Répondre en moins de 2 h:0.8|Satisfaction au-dessus de 90 %:0.55|Zéro ticket de plus d\'une semaine:0.3').split('|').map(function (r) { var p = r.split(':'); return [p[0], +p[1]]; }), avg = K.reduce(function (a, k) { return a + k[1]; }, 0) / K.length;
      el.style.setProperty('--fx-a', avg);
      el.innerHTML = '<div class="fx-okr-h"><svg viewBox="0 0 36 36" aria-hidden="true"><circle r="15" cx="18" cy="18"/><circle r="15" cx="18" cy="18" pathLength="100"/></svg><b>' + Math.round(avg * 100) + ' %</b><p>' + O + '</p></div><ul>' + K.map(function (k, i) { return '<li style="--fx-q:' + k[1] + ';--fx-i:' + i + '" class="' + (k[1] >= .7 ? 'fx-ok' : k[1] >= .4 ? 'fx-mid' : 'fx-low') + '"><span>' + k[0] + '</span><i></i><em>' + Math.round(k[1] * 100) + ' %</em></li>'; }).join('') + '</ul>';
    }
  });

  // Une étude de cas : avant et après
  FX.register('case-study', {
    setup: function (el) {
      var M = (el.dataset.fxItems || 'Délai de traitement:12 j:4 j|Taux d\'erreur:9 %:2 %|Satisfaction:68 %:91 %').split('|').map(function (r) { return r.split(':'); }), after = false;
      el.innerHTML = '<small>' + (el.dataset.fxClient || 'Mutuelle régionale (fictive)') + '</small><p>' + (el.dataset.fxContext || 'Refonte du circuit de remboursement en six semaines.') + '</p><div class="fx-cst" role="group" aria-label="Période"><button type="button" aria-pressed="true">Avant</button><button type="button" aria-pressed="false">Après</button></div><dl></dl>';
      var B = el.querySelectorAll('.fx-cst button'), dl = el.querySelector('dl');
      var draw = function () { dl.innerHTML = M.map(function (m, i) { return '<div style="--fx-i:' + i + '"><dt>' + m[0] + '</dt><dd>' + (after ? m[2] : m[1]) + '</dd></div>'; }).join(''); el.classList.toggle('fx-after', after); B.forEach(function (b, i) { b.setAttribute('aria-pressed', i === +after); }); };
      B.forEach(function (b, i) { b.addEventListener('click', function () { after = !!i; draw(); }); });
      el._fxSwap = function () { after = !after; draw(); };
      draw();
    },
    trigger: function (el) { el._fxSwap(); }
  });

  // Combien coûte cette réunion, à la seconde près ?
  FX.register('meeting-cost', {
    setup: function (el) {
      var n = U.num(el, 'fxPeople', 6), rate = U.num(el, 'fxRate', 45), sec = 0, run = false, last = 0;
      el.innerHTML = '<div class="fx-mtc"><b>0 €</b><span>00:00</span></div><label>Participants <input type="number" min="1" max="50" value="' + n + '"></label><label>Coût horaire moyen <input type="number" min="10" max="300" value="' + rate + '"> €</label><button type="button">▶ Démarrer</button>';
      var b = el.querySelector('.fx-mtc b'), t = el.querySelector('.fx-mtc span'), I = el.querySelectorAll('input'), btn = el.querySelector('button');
      var draw = function () { var c = I[0].value * I[1].value * sec / 3600; b.textContent = c.toLocaleString('fr-FR', { maximumFractionDigits: 0 }) + ' €'; t.textContent = String(Math.floor(sec / 60)).padStart(2, '0') + ':' + String(Math.floor(sec % 60)).padStart(2, '0'); el.classList.toggle('fx-hot', c > 200); };
      btn.addEventListener('click', function () { run = !run; last = performance.now(); btn.textContent = run ? '❚❚ Pause' : '▶ Reprendre'; });
      I.forEach(function (x) { x.addEventListener('input', draw); });
      (function loop(now) { if (run) { sec += (now - last) / 1000 * U.num(el, 'fxSpeed', 1); draw(); } last = now; requestAnimationFrame(loop); })(performance.now());
      draw();
    }
  });

  // Un chemin de mission jalonné de drapeaux
  FX.register('milestone-path', {
    entrance: true,
    setup: function (el) {
      var M = (el.dataset.fxItems || 'Lancement|Diagnostic|Ateliers|Plan d\'action|Bilan').split('|'), k = U.num(el, 'fxDone', 3), n = M.length, P = M.map(function (m, i) { return [10 + i * 80 / (n - 1), i % 2 ? 22 : 48]; }), d = 'M' + P.map(function (p) { return p.join(' '); }).join('L');
      el.innerHTML = '<svg viewBox="0 0 100 64" aria-hidden="true"><path d="' + d + '" class="fx-mlp-b"/><path d="' + d + '" class="fx-mlp-f" pathLength="1" style="--fx-p:' + (k - 1) / (n - 1) + '"/>' + P.map(function (p, i) { return '<g class="' + (i < k ? 'fx-done' : '') + '" style="--fx-i:' + i + '"><circle cx="' + p[0] + '" cy="' + p[1] + '" r="3"/>' + (i < k ? '<path d="M' + p[0] + ' ' + p[1] + 'v-11l6 3l-6 3" class="fx-mlp-fl"/>' : '') + '<text x="' + p[0] + '" y="' + (p[1] + 10) + '">' + M[i] + '</text></g>'; }).join('') + '</svg><p>' + k + ' jalon' + (k > 1 ? 's' : '') + ' franchi' + (k > 1 ? 's' : '') + ' sur ' + n + ' · prochain : ' + (M[k] || 'mission terminée') + '</p>';
    }
  });

  // Urgent ou important ? Classer ses tâches
  FX.register('priority-matrix', {
    setup: function (el) {
      var T = (el.dataset.fxItems || 'Répondre au client mécontent:11|Préparer le séminaire:01|Trier les courriels:10|Ranger le bureau:00').split('|').map(function (r) { var p = r.split(':'); return { t: p[0], u: p[1][0] === '1', i: p[1][1] === '1' }; }), Q = { '11': 'Faire maintenant', '01': 'Planifier', '10': 'Déléguer', '00': 'Abandonner' };
      el.innerHTML = '<div class="fx-prm">' + ['11', '01', '10', '00'].map(function (k) { return '<div data-k="' + k + '"><b>' + Q[k] + '</b></div>'; }).join('') + '</div><ul></ul>';
      var ul = el.querySelector('ul');
      var draw = function () { el.querySelectorAll('.fx-prm span').forEach(function (s) { s.remove(); }); T.forEach(function (x) { var s = document.createElement('span'); s.textContent = x.t; el.querySelector('[data-k="' + (+x.u) + (+x.i) + '"]').appendChild(s); }); };
      T.forEach(function (x) { var li = U.make('li', '', ul); li.innerHTML = '<span>' + x.t + '</span><label><input type="checkbox"' + (x.u ? ' checked' : '') + '> urgent</label><label><input type="checkbox"' + (x.i ? ' checked' : '') + '> important</label>'; var I = li.querySelectorAll('input'); I[0].addEventListener('change', function () { x.u = I[0].checked; draw(); }); I[1].addEventListener('change', function () { x.i = I[1].checked; draw(); }); });
      draw();
    }
  });

  // Trois scénarios, trois trajectoires
  FX.register('scenario-toggle', {
    setup: function (el) {
      var S = { 'Prudent': [100, 104, 107, 109, 112], 'Central': [100, 108, 117, 126, 135], 'Ambitieux': [100, 114, 131, 150, 172] }, Y = ['2026', '2027', '2028', '2029', '2030'], M = 180;
      el.innerHTML = '<div class="fx-scn" role="radiogroup" aria-label="Scénario"></div><svg viewBox="0 0 100 50" preserveAspectRatio="none" aria-hidden="true"><path class="fx-scn-o"/><path class="fx-scn-o"/><path class="fx-scn-l"/></svg><div class="fx-scn-x">' + Y.map(function (y) { return '<span>' + y + '</span>'; }).join('') + '</div><p aria-live="polite"></p>';
      var g = el.querySelector('.fx-scn'), L = el.querySelector('.fx-scn-l'), O = el.querySelectorAll('.fx-scn-o'), p = el.querySelector('p');
      var d = function (v) { return 'M' + v.map(function (x, i) { return (i / 4 * 100).toFixed(1) + ' ' + (48 - (x - 90) / (M - 90) * 46).toFixed(1); }).join('L'); };
      Object.keys(S).forEach(function (k, i) {
        var b = U.make('button', '', g); b.type = 'button'; b.setAttribute('role', 'radio'); b.textContent = k;
        b.addEventListener('click', function () { g.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-checked', x === b); }); L.setAttribute('d', d(S[k])); var o = Object.keys(S).filter(function (x) { return x !== k; }); O.forEach(function (x, j) { x.setAttribute('d', d(S[o[j]])); }); p.innerHTML = 'Scénario ' + k.toLowerCase() + ' : indice <b>' + S[k][4] + '</b> en 2030 (base 100 en 2026, fictif)'; });
        if (i === 1) b.click();
      });
    }
  });

  // Un score de recommandation calculé et placé sur sa jauge
  FX.register('nps-gauge', {
    entrance: true,
    setup: function (el) {
      var R = (el.dataset.fxItems || '4|6|12|9|14|22|18|35|60|70|55').split('|').map(Number), T = R.reduce(function (a, b) { return a + b; }, 0), P = R[9] + R[10], D = R.slice(0, 7).reduce(function (a, b) { return a + b; }, 0), s = Math.round((P - D) / T * 100);
      el.style.setProperty('--fx-s', (s + 100) / 200);
      el.innerHTML = '<svg viewBox="0 0 100 56" aria-hidden="true"><path d="M8 50A42 42 0 0 1 92 50" class="fx-npg-b"/><path d="M8 50A42 42 0 0 1 92 50" class="fx-npg-v" pathLength="1"/><line x1="50" y1="50" x2="50" y2="14" class="fx-npg-n"/></svg><b>' + (s > 0 ? '+' : '') + s + '</b><div class="fx-npg-l"><span style="--fx-c:var(--fx-up,#2eaf63)">Promoteurs ' + Math.round(P / T * 100) + ' %</span><span style="--fx-c:#8a8f98">Passifs ' + Math.round((T - P - D) / T * 100) + ' %</span><span style="--fx-c:var(--fx-down,#d0261c)">Détracteurs ' + Math.round(D / T * 100) + ' %</span></div><small>' + T + ' réponses fictives</small>';
    }
  });

  // Une carte des marchés en bulles
  FX.register('market-bubbles', {
    entrance: true,
    setup: function (el) {
      var M = (el.dataset.fxItems || 'Particuliers:20:12:40|Entreprises:45:6:70|Export:10:18:25|Collectivités:30:3:30').split('|').map(function (r) { var p = r.split(':'); return [p[0], +p[1], +p[2], +p[3]]; }), C = ['#ff6a3d', '#2d6fd2', '#2eaf63', '#6b4fa0'];
      el.innerHTML = '<div class="fx-mkb"><span class="fx-mkb-y">Croissance</span><span class="fx-mkb-x">Part de marché</span>' + M.map(function (m, i) { return '<button type="button" style="--fx-x:' + m[1] / 50 + ';--fx-y:' + m[2] / 20 + ';--fx-r:' + Math.sqrt(m[3]) * 5 + 'px;--fx-c:' + C[i % 4] + ';--fx-i:' + i + '" aria-label="' + m[0] + ' : part ' + m[1] + ' %, croissance ' + m[2] + ' %, chiffre d\'affaires ' + m[3] + ' k€">' + m[0] + '</button>'; }).join('') + '</div><output aria-live="polite">Touchez une bulle · données fictives</output>';
      var o = el.querySelector('output');
      el.querySelectorAll('.fx-mkb button').forEach(function (b, i) { b.addEventListener('click', function () { var m = M[i]; o.innerHTML = '<b>' + m[0] + '</b> · part ' + m[1] + ' % · croissance ' + m[2] + ' % · ' + m[3] + ' k€'; }); });
    }
  });

  // Cinq fois « pourquoi ? » pour remonter à la cause
  FX.register('five-whys', {
    setup: function (el) {
      var C = (el.dataset.fxItems || 'Le client a reçu sa commande en retard.|Le colis est parti avec deux jours de retard.|Le stock affiché était faux.|L\'inventaire n\'est fait qu\'une fois par an.|Personne n\'est chargé du suivi du stock.').split('|'), k = 1;
      el.innerHTML = '<ol aria-live="polite"></ol><button type="button">Pourquoi ?</button>';
      var ol = el.querySelector('ol'), b = el.querySelector('button');
      var add = function () { var li = U.make('li', k === C.length ? 'fx-root' : '', ol); li.textContent = C[k - 1]; b.textContent = k === C.length ? 'Recommencer' : 'Pourquoi ?'; };
      b.addEventListener('click', function () { if (k >= C.length) { ol.innerHTML = ''; k = 1; } else k++; add(); });
      add();
    }
  });

  // Un canevas de modèle d'affaires, case par case
  FX.register('lean-canvas', {
    entrance: true,
    setup: function (el) {
      var C = JSON.parse(el.dataset.fxData || '[["Problème","Vélos en panne loin d\'un atelier"],["Solution","Réparateur qui vient à domicile"],["Proposition","Votre vélo réparé sans bouger"],["Avantage","Réseau local de mécaniciens"],["Clients","Cyclistes urbains"],["Indicateurs","Réparations par semaine"],["Canaux","Bouche-à-oreille, réseaux"],["Coûts","Camionnette, pièces"],["Revenus","Forfait et abonnement"]]'), A = ['p', 's', 'v', 'a', 'c', 'i', 'h', 'k', 'r'];
      el.innerHTML = C.map(function (c, i) { return '<div tabindex="0" style="grid-area:' + A[i] + ';--fx-i:' + i + '"><b>' + c[0] + '</b><span>' + c[1] + '</span></div>'; }).join('');
    }
  });

  // Une chaîne de valeur, maillon par maillon
  FX.register('value-chain', {
    setup: function (el) {
      var V = JSON.parse(el.dataset.fxData || '[["Achats","Graines bio de producteurs voisins."],["Production","Torréfaction en petites séries."],["Logistique","Livraison à vélo en ville."],["Vente","Boutique et abonnement en ligne."],["Service","Conseil et ateliers de dégustation."]]');
      el.innerHTML = '<div class="fx-vlc" role="tablist" aria-label="Maillons"></div><p role="tabpanel" aria-live="polite"></p>';
      var g = el.querySelector('.fx-vlc'), p = el.querySelector('p');
      V.forEach(function (v, i) { var b = U.make('button', '', g); b.type = 'button'; b.setAttribute('role', 'tab'); b.textContent = v[0]; b.style.setProperty('--fx-i', i); b.addEventListener('click', function () { g.querySelectorAll('button').forEach(function (x, j) { x.setAttribute('aria-selected', x === b); x.classList.toggle('fx-before', j < i); }); p.innerHTML = '<b>' + v[0] + '</b> · ' + v[1]; p.classList.remove('fx-go'); void p.offsetWidth; p.classList.add('fx-go'); }); if (!i) b.click(); });
    }
  });
})(window.FX);
