/* Pack 47 — Recherche */
(function (FX) {
  'use strict';
  var U = FX.util;

  // Citer un article dans le style de son choix
  FX.register('citation-format', {
    setup: function (el) {
      var d = JSON.parse(el.dataset.fxData || '{"nom":"Orsel","prenom":"Camille","annee":"2026","titre":"Les marées lentes du golfe","revue":"Revue fictive des littoraux","vol":"12","num":"3","pages":"45-61"}');
      var S = {
        'Auteur-date': d.nom + ', ' + d.prenom[0] + '. (' + d.annee + '). ' + d.titre + '. ' + d.revue + ', ' + d.vol + '(' + d.num + '), ' + d.pages + '.',
        'Numérique': '[1] ' + d.prenom[0] + '. ' + d.nom + ', « ' + d.titre + ' », ' + d.revue + ', vol. ' + d.vol + ', no ' + d.num + ', p. ' + d.pages + ', ' + d.annee + '.',
        'BibTeX': '@article{' + d.nom.toLowerCase() + d.annee + ',\n  author = {' + d.nom + ', ' + d.prenom + '},\n  title = {' + d.titre + '},\n  journal = {' + d.revue + '},\n  year = {' + d.annee + '},\n  volume = {' + d.vol + '},\n  number = {' + d.num + '},\n  pages = {' + d.pages.replace('-', '--') + '}\n}'
      };
      el.innerHTML = '<div class="fx-ctf-t" role="group" aria-label="Style de citation"></div><pre tabindex="0"></pre><button type="button" class="fx-ctf-c">Copier</button><small aria-live="polite">Référence fictive</small>';
      var g = el.querySelector('.fx-ctf-t'), pre = el.querySelector('pre'), c = el.querySelector('.fx-ctf-c'), s = el.querySelector('small');
      Object.keys(S).forEach(function (k, i) {
        var b = U.make('button', '', g); b.type = 'button'; b.textContent = k;
        b.addEventListener('click', function () { g.querySelectorAll('button').forEach(function (y) { y.setAttribute('aria-pressed', y === b); }); pre.textContent = S[k]; pre.classList.remove('fx-go'); void pre.offsetWidth; pre.classList.add('fx-go'); });
        if (!i) b.click();
      });
      c.addEventListener('click', function () { if (navigator.clipboard) navigator.clipboard.writeText(pre.textContent).then(function () { s.textContent = 'Copié dans le presse-papiers'; }, function () { s.textContent = 'Copie impossible : sélectionnez le texte'; }); c.classList.remove('fx-go'); void c.offsetWidth; c.classList.add('fx-go'); });
    }
  });

  // Un résumé en bref, ou complet
  FX.register('abstract-toggle', {
    setup: function (el) {
      var S = el.dataset.fxShort || 'Les marées lentes protègent mieux les dunes que prévu.', L = el.dataset.fxLong || 'Nous avons suivi douze plages pendant trois hivers. Lorsque la marée monte lentement, le sable se redépose davantage au pied des dunes, ce qui limite leur recul. L\'effet disparaît lors des tempêtes fortes. Données fictives.';
      el.innerHTML = '<div class="fx-abt" role="tablist" aria-label="Résumé"><button type="button" role="tab" aria-selected="true">En bref</button><button type="button" role="tab" aria-selected="false">Résumé complet</button></div><div class="fx-abt-b"><p></p></div>';
      var T = el.querySelectorAll('[role=tab]'), box = el.querySelector('.fx-abt-b'), p = box.querySelector('p');
      var show = function (i) {
        var h0 = box.offsetHeight;
        T.forEach(function (t, j) { t.setAttribute('aria-selected', i === j); });
        p.textContent = i ? L : S; p.className = i ? '' : 'fx-abt-s';
        var h1 = box.scrollHeight;
        if (!U.reduced) box.animate([{ height: h0 + 'px' }, { height: h1 + 'px' }], { duration: 300, easing: 'ease-out' });
        p.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300 });
      };
      T.forEach(function (t, i) { t.addEventListener('click', function () { show(i); }); });
      show(0);
    }
  });

  // Un tableau de données qui se trie, lignes animées
  FX.register('dataset-sort', {
    setup: function (el) {
      var H = ['Station', 'Temp. °C', 'Vent km/h'], D = (el.dataset.fxItems || 'Nord:11.2:24|Port:13.5:31|Colline:9.8:18|Phare:12.1:42|Marais:10.4:12').split('|').map(function (r) { return r.split(':'); }), col = -1, dir = 1;
      el.innerHTML = '<table><caption>Relevés fictifs</caption><thead><tr>' + H.map(function (h, i) { return '<th aria-sort="none"><button type="button">' + h + '</button></th>'; }).join('') + '</tr></thead><tbody>' + D.map(function (r) { return '<tr>' + r.map(function (c, i) { return '<td>' + (i ? (+c).toLocaleString('fr-FR') : c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>';
      var tb = el.querySelector('tbody'), th = el.querySelectorAll('th');
      th.forEach(function (t, i) {
        t.querySelector('button').addEventListener('click', function () {
          dir = col === i ? -dir : 1; col = i;
          th.forEach(function (x, j) { x.setAttribute('aria-sort', j === i ? (dir > 0 ? 'ascending' : 'descending') : 'none'); });
          var R = [].slice.call(tb.rows), first = R.map(function (r) { return r.getBoundingClientRect().top; });
          var val = function (r) { var v = r.cells[i].textContent; return i ? parseFloat(v.replace(',', '.')) : v; };
          R.slice().sort(function (a, b) { var x = val(a), y = val(b); return (x > y ? 1 : x < y ? -1 : 0) * dir; }).forEach(function (r) { tb.appendChild(r); });
          if (!U.reduced) R.forEach(function (r, k) { var dy = first[k] - r.getBoundingClientRect().top; if (dy) r.animate([{ transform: 'translateY(' + dy + 'px)' }, { transform: 'none' }], { duration: 350, easing: 'cubic-bezier(.2,.8,.2,1)' }); });
        });
      });
    }
  });

  // Une molécule qui tourne, que l'on peut faire pivoter à la main
  FX.register('molecule-spin', {
    setup: function (el) {
      var M = { 'Eau H₂O': [['O', 0, 0, 0], ['H', .76, .59, 0], ['H', -.76, .59, 0]], 'Dioxyde de carbone CO₂': [['C', 0, 0, 0], ['O', 1.16, 0, 0], ['O', -1.16, 0, 0]], 'Méthane CH₄': [['C', 0, 0, 0], ['H', .63, .63, .63], ['H', -.63, -.63, .63], ['H', -.63, .63, -.63], ['H', .63, -.63, -.63]] }, C = { H: ['#f2f2f2', 7], O: ['#e0413a', 11], C: ['#3b3b3b', 10] }, k = Object.keys(M)[0], a = 0, b = .3, drag = null;
      el.innerHTML = '<svg viewBox="-60 -60 120 120" role="img"></svg><select aria-label="Molécule">' + Object.keys(M).map(function (x) { return '<option>' + x + '</option>'; }).join('') + '</select>';
      var svg = el.querySelector('svg'), s = el.querySelector('select');
      el._fxDraw = function () {
        var A = M[k], P = A.map(function (p) { var x = p[1] * Math.cos(a) + p[3] * Math.sin(a), z = -p[1] * Math.sin(a) + p[3] * Math.cos(a), y = p[2] * Math.cos(b) - z * Math.sin(b); z = p[2] * Math.sin(b) + z * Math.cos(b); return [p[0], x * 38, y * 38, z]; }), h = '';
        for (var i = 1; i < P.length; i++) h += '<line x1="0" y1="0" x2="' + P[i][1].toFixed(1) + '" y2="' + P[i][2].toFixed(1) + '"/>';
        P.map(function (p, i) { return [p, i]; }).sort(function (u, v) { return u[0][3] - v[0][3]; }).forEach(function (q) { var p = q[0], c = C[p[0]], r = c[1] * (1 + p[3] * .12); h += '<circle cx="' + p[1].toFixed(1) + '" cy="' + p[2].toFixed(1) + '" r="' + r.toFixed(1) + '" fill="' + c[0] + '"/><text x="' + p[1].toFixed(1) + '" y="' + (p[2] + 3).toFixed(1) + '" fill="' + (p[0] === 'H' ? '#333' : '#fff') + '">' + p[0] + '</text>'; });
        svg.innerHTML = h;
      };
      svg.setAttribute('aria-label', 'Modèle de la molécule : ' + k);
      s.addEventListener('change', function () { k = s.value; svg.setAttribute('aria-label', 'Modèle de la molécule : ' + k); el._fxDraw(); });
      svg.addEventListener('pointerdown', function (e) { drag = [e.clientX, e.clientY, a, b]; svg.setPointerCapture(e.pointerId); });
      svg.addEventListener('pointermove', function (e) { if (!drag) return; a = drag[2] + (e.clientX - drag[0]) / 40; b = U.clamp(drag[3] + (e.clientY - drag[1]) / 40, -1.4, 1.4); el._fxDraw(); });
      svg.addEventListener('pointerup', function () { drag = null; });
      el._fxSpin = function (dt) { if (!drag && !U.reduced) { a += dt * .0008; el._fxDraw(); } };
      el._fxDraw();
    },
    tick: function (el, dt) { if (el._fxSpin) el._fxSpin(dt); }
  });

  // Des tubes à essai qui se remplissent selon leurs mesures
  FX.register('sample-tubes', {
    entrance: true,
    setup: function (el) {
      var T = (el.dataset.fxItems || 'A1:72:#4aa3df|A2:45:#7cc36b|A3:88:#e8930c|A4:30:#b36bd4|A5:60:#e0413a').split('|').map(function (r) { return r.split(':'); }), box = U.make('div', 'fx-smt', el), o = U.make('output', '', el);
      o.setAttribute('aria-live', 'polite'); o.textContent = 'Touchez un tube · valeurs fictives';
      T.forEach(function (t, i) {
        var b = U.make('button', '', box);
        b.type = 'button'; b.style.setProperty('--fx-v', t[1] / 100); b.style.setProperty('--fx-c', t[2]); b.style.setProperty('--fx-i', i);
        b.setAttribute('aria-label', 'Échantillon ' + t[0] + ' : ' + t[1] + ' %');
        b.innerHTML = '<i></i><span>' + t[0] + '</span>';
        b.addEventListener('click', function () { o.innerHTML = 'Échantillon <b>' + t[0] + '</b> : ' + t[1] + ' % du seuil'; });
      });
    }
  });

  // Auteurs et affiliations qui s'éclairent mutuellement
  FX.register('author-affil', {
    setup: function (el) {
      var A = (el.dataset.fxItems || 'C. Orsel:1,2|N. Variel:2|L. Berthe:1,3|S. Ivel:3').split('|').map(function (r) { var p = r.split(':'); return [p[0], p[1].split(',')]; }), F = (el.dataset.fxAffil || 'Institut fictif des côtes|Université imaginaire du Nord|Laboratoire des marées (fictif)').split('|');
      el.innerHTML = '<p class="fx-afl-a">' + A.map(function (a) { return '<button type="button" data-f="' + a[1].join(' ') + '">' + a[0] + '<sup>' + a[1].join(',') + '</sup></button>'; }).join(', ') + '</p><ol>' + F.map(function (f, i) { return '<li tabindex="0" data-f="' + (i + 1) + '">' + f + '</li>'; }).join('') + '</ol>';
      var on = function (fs) { el.querySelectorAll('[data-f]').forEach(function (n) { var mine = n.dataset.f.split(' '); n.classList.toggle('fx-lit', !!fs && mine.some(function (x) { return fs.indexOf(x) >= 0; })); }); el.classList.toggle('fx-dim', !!fs); };
      el.querySelectorAll('[data-f]').forEach(function (n) { ['mouseenter', 'focus'].forEach(function (ev) { n.addEventListener(ev, function () { on(n.dataset.f.split(' ')); }); }); ['mouseleave', 'blur'].forEach(function (ev) { n.addEventListener(ev, function () { on(null); }); }); });
    }
  });

  // Une équation résolue pas à pas
  FX.register('equation-steps', {
    setup: function (el) {
      var S = (el.dataset.fxItems || '2x + 3 = 11:|2x = 8:on retire 3 des deux côtés|x = 4:on divise les deux côtés par 2').split('|').map(function (r) { var i = r.indexOf(':'); return [r.slice(0, i), r.slice(i + 1)]; }), k = 0;
      el.innerHTML = '<ol aria-live="polite"></ol><button type="button"></button>';
      var ol = el.querySelector('ol'), b = el.querySelector('button');
      var add = function () { var s = S[k], li = U.make('li', k === S.length - 1 ? 'fx-last' : '', ol); li.innerHTML = (s[1] ? '<small>' + s[1] + '</small>' : '') + '<b>' + s[0].replace(/([a-z])/g, '<i>$1</i>') + '</b>'; k++; b.textContent = k < S.length ? 'Étape suivante' : 'Recommencer'; };
      b.addEventListener('click', function () { if (k >= S.length) { ol.innerHTML = ''; k = 0; } add(); });
      add();
    }
  });

  // Le calendrier d'un projet de recherche
  FX.register('research-gantt', {
    entrance: true,
    setup: function (el) {
      var M = U.num(el, 'fxMonths', 12), now = U.num(el, 'fxNow', 5), T = (el.dataset.fxItems || 'Revue de littérature:0:3|Terrain:2:5|Analyse:6:4|Rédaction:9:3').split('|').map(function (r) { return r.split(':'); });
      el.style.setProperty('--fx-m', M);
      el.innerHTML = '<div class="fx-rgt">' + T.map(function (t, i) { var done = Math.max(0, Math.min(1, (now - t[1]) / t[2])); return '<span>' + t[0] + '</span><div><i style="--fx-s:' + t[1] + ';--fx-l:' + t[2] + ';--fx-d:' + done + ';--fx-i:' + i + '" title="Mois ' + (+t[1] + 1) + ' à ' + (+t[1] + +t[2]) + '"></i></div>'; }).join('') + '<b style="--fx-n:' + now + '" aria-hidden="true"></b></div><small>Mois ' + (now + 1) + ' sur ' + M + ' · calendrier fictif</small>';
    }
  });

  // La démarche scientifique en trois étapes
  FX.register('hypothesis-card', {
    setup: function (el) {
      var S = JSON.parse(el.dataset.fxData || '[["Hypothèse","Les dunes plantées d\'oyats reculent moins vite."],["Méthode","Comparer 6 dunes plantées et 6 nues pendant 3 hivers."],["Résultat","Recul moyen : 1,2 m contre 3,5 m. Hypothèse soutenue (données fictives)."]]'), k = 0;
      el.innerHTML = '<div class="fx-hyc-n" role="tablist">' + S.map(function (s, i) { return '<button type="button" role="tab" aria-selected="' + !i + '"><b>' + (i + 1) + '</b>' + s[0] + '</button>'; }).join('') + '</div><div class="fx-hyc-c" role="tabpanel" aria-live="polite"><p></p></div>';
      var T = el.querySelectorAll('[role=tab]'), p = el.querySelector('.fx-hyc-c p');
      var go = function (i, dir) { k = i; T.forEach(function (t, j) { t.setAttribute('aria-selected', j === k); t.classList.toggle('fx-past', j < k); }); p.textContent = S[k][1]; p.style.setProperty('--fx-dir', dir || 1); p.classList.remove('fx-go'); void p.offsetWidth; p.classList.add('fx-go'); el.dataset.fxStep = k; };
      T.forEach(function (t, i) { t.addEventListener('click', function () { go(i, i >= k ? 1 : -1); }); });
      el._fxNext = function () { go((k + 1) % S.length, 1); };
      go(0);
    },
    trigger: function (el) { el._fxNext(); }
  });

  // Les articles qui en citent un autre, en étoile
  FX.register('citation-graph', {
    entrance: true,
    setup: function (el) {
      var C = (el.dataset.fxItems || 'Dunes et vent:2024|Érosion côtière:2025|Oyats et sable:2025|Tempêtes d\'hiver:2026|Plages du Nord:2026|Modèle des marées:2026').split('|').map(function (r) { return r.split(':'); }), n = C.length, h = '<svg viewBox="-60 -50 120 100" aria-hidden="true">';
      C.forEach(function (c, i) { var a = i / n * 2 * Math.PI - Math.PI / 2, x = (Math.cos(a) * 42).toFixed(1), y = (Math.sin(a) * 36).toFixed(1); h += '<line x2="' + x + '" y2="' + y + '" style="--fx-i:' + i + '" pathLength="1"/><circle cx="' + x + '" cy="' + y + '" r="' + (4 + (+c[1] - 2023)) + '" style="--fx-i:' + i + '"/>'; });
      h += '<circle r="10" class="fx-ctg-c"/></svg>';
      el.innerHTML = h + '<div class="fx-ctg-l"></div><output aria-live="polite">Article central cité ' + n + ' fois (fictif)</output>';
      var L = el.querySelector('.fx-ctg-l'), o = el.querySelector('output');
      C.forEach(function (c, i) { var b = U.make('button', '', L); b.type = 'button'; b.textContent = c[1]; b.addEventListener('click', function () { el.querySelectorAll('svg circle:not(.fx-ctg-c)').forEach(function (x, j) { x.classList.toggle('fx-sel', j === i); }); o.innerHTML = '<b>' + c[0] + '</b> (' + c[1] + ') cite l\'article central'; }); });
    }
  });

  // Parcourir le spectre visible, nanomètre par nanomètre
  FX.register('spectrum-slider', {
    setup: function (el) {
      var rgb = function (w) {
        var r = 0, g = 0, b = 0;
        if (w < 440) { r = (440 - w) / 60; b = 1; } else if (w < 490) { g = (w - 440) / 50; b = 1; } else if (w < 510) { g = 1; b = (510 - w) / 20; } else if (w < 580) { r = (w - 510) / 70; g = 1; } else if (w < 645) { r = 1; g = (645 - w) / 65; } else r = 1;
        var f = w < 420 ? .3 + .7 * (w - 380) / 40 : w > 700 ? .3 + .7 * (750 - w) / 50 : 1;
        return 'rgb(' + [r, g, b].map(function (c) { return Math.round(255 * Math.pow(c * f, .8)); }).join(',') + ')';
      };
      var g = 'linear-gradient(90deg'; for (var w = 380; w <= 750; w += 10) g += ',' + rgb(w); g += ')';
      el.innerHTML = '<div class="fx-spc" style="background:' + g + '"></div><input type="range" min="380" max="750" value="' + U.num(el, 'fxWave', 520) + '" aria-label="Longueur d\'onde en nanomètres"><div class="fx-spc-o"><i></i><output aria-live="polite"></output></div>';
      var r = el.querySelector('input'), i = el.querySelector('.fx-spc-o i'), o = el.querySelector('output');
      var upd = function () { var w = +r.value, n = w < 450 ? 'violet' : w < 495 ? 'bleu' : w < 570 ? 'vert' : w < 590 ? 'jaune' : w < 620 ? 'orange' : 'rouge'; i.style.background = rgb(w); i.style.boxShadow = '0 0 16px ' + rgb(w); o.innerHTML = '<b>' + w + ' nm</b> · ' + n; };
      r.addEventListener('input', upd);
      upd();
    }
  });

  // Un histogramme dont on règle le nombre de classes
  FX.register('histogram-bins', {
    setup: function (el) {
      var seed = 7, rnd = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }, D = [];
      for (var i = 0; i < 300; i++) D.push(170 + (rnd() + rnd() + rnd() + rnd() - 2) * 14);
      var lo = Math.min.apply(null, D), hi = Math.max.apply(null, D);
      el.innerHTML = '<div class="fx-hgb" aria-hidden="true"></div><div class="fx-hgb-x"><span>' + Math.round(lo) + '</span><span>' + Math.round(hi) + ' cm</span></div><label>Classes <input type="range" min="4" max="24" value="' + U.num(el, 'fxBins', 10) + '"> <b></b></label><small>300 tailles fictives</small>';
      var box = el.querySelector('.fx-hgb'), r = el.querySelector('input'), b = el.querySelector('label b');
      var draw = function () {
        var n = +r.value, C = new Array(n).fill(0), w = (hi - lo) / n;
        D.forEach(function (v) { C[Math.min(n - 1, Math.floor((v - lo) / w))]++; });
        var m = Math.max.apply(null, C);
        box.innerHTML = C.map(function (c) { return '<i style="height:' + (c / m * 100) + '%" title="' + c + '"></i>'; }).join('');
        b.textContent = n;
      };
      r.addEventListener('input', draw);
      draw();
    }
  });

  // Un nuage de points et sa droite de tendance
  FX.register('scatter-fit', {
    entrance: true,
    setup: function (el) {
      el.innerHTML = '<svg viewBox="0 0 100 70" aria-hidden="true"></svg><div><button type="button">Nouveau tirage</button><output aria-live="polite"></output></div>';
      var svg = el.querySelector('svg'), o = el.querySelector('output');
      var draw = function () {
        var P = [], sl = U.rand(-.6, .9);
        for (var i = 0; i < 24; i++) { var x = U.rand(5, 95); P.push([x, 35 + (x - 50) * sl * .6 + U.rand(-14, 14)]); }
        var n = P.length, mx = 0, my = 0; P.forEach(function (p) { mx += p[0] / n; my += p[1] / n; });
        var sxy = 0, sxx = 0, syy = 0; P.forEach(function (p) { sxy += (p[0] - mx) * (p[1] - my); sxx += (p[0] - mx) * (p[0] - mx); syy += (p[1] - my) * (p[1] - my); });
        var a = sxy / sxx, b = my - a * mx, r = sxy / Math.sqrt(sxx * syy);
        svg.innerHTML = '<line class="fx-scf-ax" x1="2" y1="68" x2="98" y2="68"/><line class="fx-scf-ax" x1="2" y1="2" x2="2" y2="68"/>' + P.map(function (p, i) { return '<circle cx="' + p[0].toFixed(1) + '" cy="' + (70 - p[1]).toFixed(1) + '" r="1.8" style="--fx-i:' + i + '"/>'; }).join('') + '<line class="fx-scf-l" x1="5" y1="' + (70 - (a * 5 + b)).toFixed(1) + '" x2="95" y2="' + (70 - (a * 95 + b)).toFixed(1) + '" pathLength="1"/>';
        o.innerHTML = 'r = ' + r.toFixed(2).replace('.', ',') + ' · ' + (Math.abs(r) > .7 ? 'lien fort' : Math.abs(r) > .3 ? 'lien modéré' : 'lien faible');
        el.classList.remove('fx-in'); void el.offsetWidth; el.classList.add('fx-in');
      };
      el.querySelector('button').addEventListener('click', draw);
      draw();
    }
  });

  // Combien de personnes interroger ?
  FX.register('sample-size', {
    setup: function (el) {
      var Z = { '90 %': 1.645, '95 %': 1.96, '99 %': 2.576 };
      el.innerHTML = '<label>Marge d\'erreur <input type="range" min="1" max="10" step=".5" value="3"> <b></b></label><div role="radiogroup" aria-label="Niveau de confiance"></div><p aria-live="polite"><strong>0</strong> réponses nécessaires</p><small>Proportion de 50 %, grande population.</small>';
      var r = el.querySelector('input'), mb = el.querySelector('label b'), g = el.querySelector('[role=radiogroup]'), s = el.querySelector('strong'), z = 1.96, cur = 0;
      var upd = function () {
        var e = r.value / 100, n = Math.ceil(z * z * .25 / (e * e));
        mb.textContent = '± ' + String(r.value).replace('.', ',') + ' pts';
        var from = cur; cur = n;
        U.tween(s, 400, function (p) { s.textContent = Math.round(from + (n - from) * U.easeOut(p)).toLocaleString('fr-FR'); });
      };
      Object.keys(Z).forEach(function (k) { var b = U.make('button', '', g); b.type = 'button'; b.setAttribute('role', 'radio'); b.textContent = k; b.setAttribute('aria-checked', k === '95 %'); b.addEventListener('click', function () { z = Z[k]; g.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-checked', x === b); }); upd(); }); });
      r.addEventListener('input', upd);
      upd();
    }
  });

  // Un cadenas qui s'ouvre : l'article est en accès libre
  FX.register('open-access', {
    entrance: true,
    setup: function (el) {
      var l = el.dataset.fxLicense || 'CC BY 4.0';
      el.innerHTML = '<svg viewBox="0 0 24 30" aria-hidden="true"><path class="fx-oac-s" d="M6 13V8a6 6 0 0 1 12 0v5"/><rect x="3" y="13" width="18" height="15" rx="3"/><circle cx="12" cy="20" r="2"/></svg><div><b>Accès libre</b><small>Licence ' + l + '</small></div>';
    }
  });

  // Les versions successives d'une prépublication
  FX.register('preprint-versions', {
    setup: function (el) {
      var V = (el.dataset.fxItems || 'v1:12 janv.:Première version déposée.|v2:3 mars:Ajout d\'une station de mesure, figure 4 corrigée.|v3:20 juin:Version révisée après relecture par les pairs.').split('|').map(function (r) { var p = r.split(':'); return [p[0], p[1], p.slice(2).join(':')]; });
      el.innerHTML = '<div class="fx-ppv2" role="tablist" aria-label="Versions"></div><div class="fx-ppv2-d" role="tabpanel" aria-live="polite"></div>';
      var bar = el.querySelector('.fx-ppv2'), d = el.querySelector('.fx-ppv2-d');
      V.forEach(function (v, i) {
        var b = U.make('button', '', bar); b.type = 'button'; b.setAttribute('role', 'tab'); b.innerHTML = '<b>' + v[0] + '</b><small>' + v[1] + '</small>';
        b.addEventListener('click', function () { bar.querySelectorAll('button').forEach(function (x, j) { x.setAttribute('aria-selected', x === b); x.classList.toggle('fx-before', j < i); }); bar.style.setProperty('--fx-p', i / (V.length - 1)); d.innerHTML = '<b>' + v[0] + (i === V.length - 1 ? ' · dernière version' : '') + '</b><p>' + v[2] + '</p>'; d.classList.remove('fx-go'); void d.offsetWidth; d.classList.add('fx-go'); });
        if (i === V.length - 1) setTimeout(function () { b.click(); });
      });
    }
  });

  // Une lunette qui grossit le ciel sous le pointeur
  FX.register('telescope-view', {
    setup: function (el) {
      var W = 240, H = 150, cv = document.createElement('canvas'), x = cv.getContext('2d'), seed = 3, rnd = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
      cv.width = W * 2; cv.height = H * 2;
      x.fillStyle = '#05060f'; x.fillRect(0, 0, W * 2, H * 2);
      var g = x.createRadialGradient(330, 110, 0, 330, 110, 60); g.addColorStop(0, '#6c5ce755'); g.addColorStop(1, 'transparent'); x.fillStyle = g; x.fillRect(0, 0, W * 2, H * 2);
      for (var i = 0; i < 420; i++) { var r = rnd() < .92 ? rnd() * .9 + .2 : rnd() * 1.6 + 1; x.fillStyle = ['#fff', '#cfe0ff', '#ffe8c4'][Math.floor(rnd() * 3)]; x.globalAlpha = .4 + rnd() * .6; x.beginPath(); x.arc(rnd() * W * 2, rnd() * H * 2, r, 0, 7); x.fill(); }
      var url = cv.toDataURL();
      el.setAttribute('role', 'img'); el.setAttribute('aria-label', 'Champ d\'étoiles fictif, avec une lunette grossissante');
      el.tabIndex = 0;
      el.style.backgroundImage = 'url(' + url + ')';
      var lens = U.make('div', 'fx-tlv', el), lx = W / 2, ly = H / 2, z = 2.5;
      lens.style.backgroundImage = 'url(' + url + ')';
      var put = function () { lens.style.left = lx + 'px'; lens.style.top = ly + 'px'; lens.style.backgroundSize = W * z + 'px ' + H * z + 'px'; lens.style.backgroundPosition = (-lx * z + 40) + 'px ' + (-ly * z + 40) + 'px'; };
      el.addEventListener('pointermove', function (e) { var R = el.getBoundingClientRect(); lx = U.clamp(e.clientX - R.left, 0, W); ly = U.clamp(e.clientY - R.top, 0, H); put(); });
      el.addEventListener('keydown', function (e) { var d = { ArrowLeft: [-10, 0], ArrowRight: [10, 0], ArrowUp: [0, -10], ArrowDown: [0, 10] }[e.key]; if (d) { e.preventDefault(); lx = U.clamp(lx + d[0], 0, W); ly = U.clamp(ly + d[1], 0, H); put(); } });
      put();
    }
  });

  // La demi-vie, simulée noyau par noyau
  FX.register('half-life', {
    setup: function (el) {
      var N = 100, g = U.make('div', 'fx-hlf', el), bar = U.make('div', 'fx-hlf-b', el), o = U.make('output', '', el), step = 0;
      o.setAttribute('aria-live', 'polite');
      for (var i = 0; i < N; i++) U.make('i', '', g);
      bar.innerHTML = '<button type="button">+ 1 demi-vie</button><button type="button">Recommencer</button>';
      var B = bar.querySelectorAll('button');
      var count = function () { var n = g.querySelectorAll('i:not(.fx-gone)').length; o.innerHTML = 'Après ' + step + ' demi-vie' + (step > 1 ? 's' : '') + ' : <b>' + n + '</b> noyaux restants (attendu ≈ ' + Math.round(N / Math.pow(2, step)) + ')'; };
      B[0].addEventListener('click', function () { step++; g.querySelectorAll('i:not(.fx-gone)').forEach(function (a) { if (Math.random() < .5) a.classList.add('fx-gone'); }); count(); });
      B[1].addEventListener('click', function () { step = 0; g.querySelectorAll('i').forEach(function (a) { a.classList.remove('fx-gone'); }); count(); });
      count();
    }
  });

  // Une boîte de Petri où la population double à chaque génération
  FX.register('petri-growth', {
    setup: function (el) {
      var box = U.make('div', 'fx-ptg', el), bar = U.make('div', 'fx-ptg-b', el), o = U.make('output', '', el), gen = 0, P = [[0, 0]];
      o.setAttribute('aria-live', 'polite');
      bar.innerHTML = '<button type="button">Génération suivante</button><button type="button">Vider</button>';
      var draw = function () { box.innerHTML = P.map(function (p, i) { return '<i style="left:' + (50 + p[0]) + '%;top:' + (50 + p[1]) + '%;' + (i >= P.length / 2 && gen ? '--fx-a:1' : '') + '"></i>'; }).join(''); o.innerHTML = 'Génération ' + gen + ' : <b>' + P.length + '</b> cellule' + (P.length > 1 ? 's' : '') + ' (2<sup>' + gen + '</sup>)'; };
      var B = bar.querySelectorAll('button');
      B[0].addEventListener('click', function () {
        if (gen >= 7) { o.innerHTML += ' · la boîte est pleine'; return; }
        gen++;
        P = P.concat(P.map(function (p) { var a = U.rand(0, 6.28), d = U.rand(3, 9), x = U.clamp(p[0] + Math.cos(a) * d, -40, 40), y = U.clamp(p[1] + Math.sin(a) * d, -40, 40); var k = Math.hypot(x, y); if (k > 40) { x *= 40 / k; y *= 40 / k; } return [x, y]; }));
        draw();
      });
      B[1].addEventListener('click', function () { gen = 0; P = [[0, 0]]; draw(); });
      draw();
    }
  });

  // Les mots les plus fréquents d'un texte
  FX.register('word-frequency', {
    setup: function (el) {
      var stop = ' le la les de des du un une et en à au aux que qui ne pas pour par sur dans ce cette ces il elle ils elles on nous vous je tu se sa son ses leur leurs est sont a ont plus mais ou où avec comme tout tous '.split(' ');
      el.innerHTML = '<textarea aria-label="Texte à analyser">' + (el.dataset.fxText || 'La mer monte. La mer descend. Sur la plage, le vent souffle et la mer emporte le sable. Le vent revient, la plage change, la mer reste.') + '</textarea><ol aria-live="polite"></ol>';
      var t = el.querySelector('textarea'), ol = el.querySelector('ol');
      var run = function () {
        var C = {};
        (t.value.toLowerCase().match(/[\p{L}'’-]+/gu) || []).forEach(function (w) { w = w.replace(/^[a-z]['’]/, ''); if (w.length > 1 && stop.indexOf(' ' + w + ' ') < 0 && stop.indexOf(w) < 0) C[w] = (C[w] || 0) + 1; });
        var T = Object.keys(C).map(function (k) { return [k, C[k]]; }).sort(function (a, b) { return b[1] - a[1]; }).slice(0, 5), m = T.length ? T[0][1] : 1;
        ol.innerHTML = T.map(function (x, i) { return '<li style="--fx-q:' + x[1] / m + ';--fx-i:' + i + '"><span>' + x[0] + '</span><b>' + x[1] + '</b></li>'; }).join('');
      };
      t.addEventListener('input', run);
      run();
    }
  });

  // Plusieurs minuteurs de laboratoire en parallèle
  FX.register('lab-timer', {
    setup: function (el) {
      var T = (el.dataset.fxItems || 'Incubation:30|Centrifugeuse:10|Séchage:20').split('|').map(function (r) { var p = r.split(':'); return { n: p[0], d: +p[1], l: +p[1], run: false }; }), ul = U.make('ul', '', el);
      T.forEach(function (t) {
        var li = U.make('li', '', ul);
        li.innerHTML = '<svg viewBox="0 0 36 36" aria-hidden="true"><circle r="15" cx="18" cy="18"/><circle r="15" cx="18" cy="18" pathLength="100"/></svg><span>' + t.n + '</span><time role="timer"></time><button type="button">▶</button>';
        t.li = li; t.tm = li.querySelector('time'); t.b = li.querySelector('button');
        t.b.setAttribute('aria-label', 'Démarrer ' + t.n);
        t.b.addEventListener('click', function () { if (t.l <= 0) { t.l = t.d; li.classList.remove('fx-done'); } t.run = !t.run; t.b.textContent = t.run ? '❚❚' : '▶'; t.b.setAttribute('aria-label', (t.run ? 'Pause ' : 'Démarrer ') + t.n); });
      });
      var draw = function () { T.forEach(function (t) { var s = Math.ceil(t.l); t.tm.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); t.li.style.setProperty('--fx-q', t.l / t.d); }); };
      var last = performance.now();
      (function loop(n) { var dt = (n - last) / 1000; last = n; T.forEach(function (t) { if (t.run) { t.l -= dt; if (t.l <= 0) { t.l = 0; t.run = false; t.b.textContent = '↺'; t.b.setAttribute('aria-label', 'Relancer ' + t.n); t.li.classList.add('fx-done'); t.tm.textContent = 'Terminé'; } } }); draw(); requestAnimationFrame(loop); })(last);
    }
  });

  // Du nanomètre au gigamètre, avec un exemple à chaque échelle
  FX.register('unit-prefix', {
    setup: function (el) {
      var P = [['nano', 'n', -9, 'l\'épaisseur d\'un brin d\'ADN (≈ 2 nm)'], ['micro', 'µ', -6, 'une bactérie (≈ 2 µm)'], ['milli', 'm', -3, 'un grain de sable (≈ 1 mm)'], ['', '', 0, 'une porte (≈ 2 m)'], ['kilo', 'k', 3, 'un petit village (≈ 1 km)'], ['méga', 'M', 6, 'la France d\'ouest en est (≈ 1 Mm)'], ['giga', 'G', 9, 'la distance Terre-Lune (≈ 0,38 Gm)']];
      el.innerHTML = '<div class="fx-upx"><b></b><sup></sup></div><input type="range" min="0" max="6" value="3" aria-label="Échelle"><p aria-live="polite"></p>';
      var big = el.querySelector('.fx-upx b'), sup = el.querySelector('.fx-upx sup'), r = el.querySelector('input'), p = el.querySelector('p');
      var upd = function () { var x = P[+r.value]; big.textContent = x[1] + 'm'; sup.textContent = '10' + (x[2] ? String(x[2]).replace('-', '−') : '⁰'); el.style.setProperty('--fx-z', (+r.value - 3) / 3); p.innerHTML = '<b>1 ' + x[0] + 'mètre</b> : ' + x[3]; big.parentNode.classList.remove('fx-go'); void big.offsetWidth; big.parentNode.classList.add('fx-go'); };
      r.addEventListener('input', upd);
      upd();
    }
  });

  // Des planètes qui tournent selon la troisième loi de Kepler
  FX.register('orbit-model', {
    setup: function (el) {
      var P = [['Mercure', .39, 3, '#b0a090'], ['Vénus', .72, 5, '#e8c46b'], ['Terre', 1, 5, '#3f8fd8'], ['Mars', 1.52, 4, '#d0573a']], box = U.make('div', 'fx-orm', el), r = document.createElement('input'), o = U.make('output', '', el), a = [0, 1, 2, 3];
      box.setAttribute('role', 'img'); box.setAttribute('aria-label', 'Orbites de Mercure, Vénus, la Terre et Mars, à l\'échelle des distances');
      U.make('b', 'fx-orm-s', box);
      P.forEach(function (p) { var ring = U.make('div', 'fx-orm-r', box); ring.style.setProperty('--fx-d', p[1] / 1.52); var pl = U.make('i', '', ring); pl.style.setProperty('--fx-s', p[2] + 'px'); pl.style.background = p[3]; pl.title = p[0]; });
      r.type = 'range'; r.min = 1; r.max = 10; r.value = 3; r.setAttribute('aria-label', 'Vitesse');
      el.insertBefore(r, o);
      o.setAttribute('aria-live', 'polite');
      var R = box.querySelectorAll('.fx-orm-r'), last = performance.now();
      var lab = function () { o.textContent = '1 année terrestre ≈ ' + (12 / r.value).toFixed(1).replace('.', ',') + ' s'; };
      r.addEventListener('input', lab); lab();
      (function loop(n) { var dt = Math.min(.1, (n - last) / 1000); last = n; if (!U.reduced) P.forEach(function (p, i) { a[i] += dt * r.value / 12 * 360 / Math.pow(p[1], 1.5); R[i].style.transform = 'rotate(' + a[i] + 'deg)'; }); requestAnimationFrame(loop); })(last);
    }
  });

  // Le flux en direct d'un capteur
  FX.register('sensor-stream', {
    setup: function (el) {
      var D = [], v = U.num(el, 'fxStart', 18), N = 40, run = true;
      for (var i = 0; i < N; i++) { v += U.rand(-.4, .4); D.push(v); }
      el.innerHTML = '<div class="fx-sns-h"><span><i aria-hidden="true"></i>' + (el.dataset.fxLabel || 'Température, station Nord') + '</span><button type="button" aria-pressed="false">Pause</button></div><svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true"><path class="fx-sns-a"/><path class="fx-sns-l"/><circle r="1.6"/></svg><p aria-live="off"></p><small>Données simulées</small>';
      var pa = el.querySelector('.fx-sns-a'), pl = el.querySelector('.fx-sns-l'), c = el.querySelector('circle'), p = el.querySelector('p'), b = el.querySelector('button');
      var draw = function () {
        var lo = Math.min.apply(null, D), hi = Math.max.apply(null, D), sp = hi - lo || 1, d = D.map(function (x, i) { return (i / (N - 1) * 100).toFixed(1) + ' ' + (36 - (x - lo) / sp * 32).toFixed(1); });
        pl.setAttribute('d', 'M' + d.join('L')); pa.setAttribute('d', 'M' + d.join('L') + 'L100 40L0 40Z');
        var e = d[N - 1].split(' '); c.setAttribute('cx', e[0]); c.setAttribute('cy', e[1]);
        p.innerHTML = '<b>' + D[N - 1].toFixed(1).replace('.', ',') + ' °C</b> · min ' + lo.toFixed(1).replace('.', ',') + ' · max ' + hi.toFixed(1).replace('.', ',');
      };
      setInterval(function () { if (!run || U.reduced) return; v = U.clamp(v + U.rand(-.5, .5), 10, 30); D.push(v); D.shift(); draw(); }, U.num(el, 'fxEvery', 600));
      b.addEventListener('click', function () { run = !run; b.setAttribute('aria-pressed', !run); b.textContent = run ? 'Pause' : 'Reprendre'; el.classList.toggle('fx-paused', !run); });
      draw();
    }
  });
})(window.FX);
