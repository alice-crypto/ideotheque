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

  // Une fourchette de salaire, et où se situe l'offre
  FX.register('salary-band', {
    entrance: true,
    setup: function (el) {
      var lo = U.num(el, 'fxMin', 38), hi = U.num(el, 'fxMax', 52), v = U.num(el, 'fxValue', 46), A = lo - 6, B = hi + 6, f = function (x) { return (x - A) / (B - A); };
      el.style.setProperty('--fx-a', f(lo)); el.style.setProperty('--fx-b', f(hi)); el.style.setProperty('--fx-v', f(v)); el.style.setProperty('--fx-m', f((lo + hi) / 2));
      el.innerHTML = '<p>' + (el.dataset.fxTitle || 'Chargé·e de projet, niveau 2') + '</p><div class="fx-slb"><i class="fx-slb-r"></i><i class="fx-slb-m"></i><b class="fx-slb-v"><span>' + v + ' k€</span></b></div><div class="fx-slb-l"><span>' + lo + ' k€</span><span>' + hi + ' k€</span></div><small>Brut annuel · grille fictive</small>';
    }
  });

  // Le suivi des candidatures, colonne par colonne
  FX.register('candidate-pipeline', {
    setup: function (el) {
      var S = ['Reçues', 'Entretien', 'Offre'], C = (el.dataset.fxItems || 'A. M.:0|L. D.:0|S. K.:1|N. R.:0|T. B.:2').split('|').map(function (r) { var p = r.split(':'); return [p[0], +p[1]]; });
      el.innerHTML = '<div class="fx-cdp">' + S.map(function (s, i) { return '<section data-s="' + i + '"><h4>' + s + ' <span></span></h4></section>'; }).join('') + '</div><small aria-live="polite">Touchez une candidature pour la faire avancer · initiales fictives</small>';
      var o = el.querySelector('small');
      var draw = function (moved) { el.querySelectorAll('.fx-cdp button').forEach(function (b) { b.remove(); }); C.forEach(function (c, i) { var b = document.createElement('button'); b.type = 'button'; b.textContent = c[0]; b.setAttribute('aria-label', c[0] + ', étape ' + S[c[1]]); if (i === moved) b.className = 'fx-mv'; b.addEventListener('click', function () { c[1] = (c[1] + 1) % S.length; o.textContent = c[0] + ' → ' + S[c[1]]; draw(i); el.querySelectorAll('.fx-cdp button')[i].focus(); }); el.querySelector('[data-s="' + c[1] + '"]').appendChild(b); }); el.querySelectorAll('.fx-cdp section').forEach(function (s, i) { s.querySelector('span').textContent = C.filter(function (c) { return c[1] === i; }).length; }); };
      draw();
    }
  });

  // Choisir son créneau d'entretien
  FX.register('interview-picker', {
    setup: function (el) {
      var base = new Date(), D = [], S = { 0: ['9:00', '10:30', '14:00'], 1: ['11:00', '15:30'], 2: [], 3: ['9:30', '13:00', '16:00'] };
      for (var i = 1; D.length < 4; i++) { var d = new Date(base); d.setDate(d.getDate() + i); if (d.getDay() % 6) D.push(d); }
      el.innerHTML = '<div class="fx-ivp-d" role="radiogroup" aria-label="Jour"></div><div class="fx-ivp-s" role="radiogroup" aria-label="Heure"></div><p aria-live="polite">Choisissez un jour</p>';
      var gd = el.querySelector('.fx-ivp-d'), gs = el.querySelector('.fx-ivp-s'), p = el.querySelector('p'), day;
      D.forEach(function (d, i) {
        var b = U.make('button', '', gd); b.type = 'button'; b.setAttribute('role', 'radio'); b.innerHTML = '<small>' + d.toLocaleDateString('fr-FR', { weekday: 'short' }) + '</small><b>' + d.getDate() + '</b>'; b.disabled = !S[i].length;
        b.addEventListener('click', function () { day = d; gd.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-checked', x === b); }); gs.innerHTML = ''; S[i].forEach(function (t, j) { var s = U.make('button', '', gs); s.type = 'button'; s.setAttribute('role', 'radio'); s.textContent = t.replace(':', ' h '); s.style.setProperty('--fx-i', j); s.addEventListener('click', function () { gs.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-checked', x === s); }); p.innerHTML = '✓ Entretien le <b>' + day.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }) + ' à ' + t.replace(':', ' h ') + '</b> (visio, 45 min)'; el.classList.add('fx-done'); }); }); p.textContent = 'Choisissez une heure'; el.classList.remove('fx-done'); });
      });
    }
  });

  // Les compétences demandées, et celles que l'on a
  FX.register('skills-match', {
    setup: function (el) {
      var S = (el.dataset.fxItems || 'Accessibilité:1|JavaScript:1|Gestion de projet:0|Animation d\'ateliers:1|Anglais professionnel:0').split('|').map(function (r) { var p = r.split(':'); return [p[0], p[1] === '1']; });
      el.innerHTML = '<div class="fx-skl"><svg viewBox="0 0 36 36" aria-hidden="true"><circle r="15" cx="18" cy="18"/><circle r="15" cx="18" cy="18" pathLength="100"/></svg><b aria-live="polite"></b></div><ul>' + S.map(function (s, i) { return '<li><label><input type="checkbox"' + (s[1] ? ' checked' : '') + '> ' + s[0] + '</label></li>'; }).join('') + '</ul>';
      var I = el.querySelectorAll('input'), b = el.querySelector('.fx-skl b');
      var run = function () { var n = [].filter.call(I, function (x) { return x.checked; }).length, q = n / I.length; el.style.setProperty('--fx-q', q); b.textContent = Math.round(q * 100) + ' %'; el.dataset.fxLevel = q >= .8 ? 'high' : q >= .5 ? 'mid' : 'low'; };
      I.forEach(function (x) { x.addEventListener('change', run); });
      run();
    }
  });

  // La première semaine d'une nouvelle recrue, jour par jour
  FX.register('first-week', {
    setup: function (el) {
      var W = JSON.parse(el.dataset.fxData || '[["Lun","Accueil, café d\'équipe, remise du matériel"],["Mar","Présentation des projets, déjeuner avec le binôme"],["Mer","Formation aux outils"],["Jeu","Première mission accompagnée"],["Ven","Point d\'étonnement avec la manager"]]'), k = U.num(el, 'fxDay', 0);
      el.innerHTML = '<div class="fx-fwk" role="tablist" aria-label="Jours"></div><div class="fx-fwk-p" role="tabpanel" aria-live="polite"></div>';
      var g = el.querySelector('.fx-fwk'), p = el.querySelector('.fx-fwk-p');
      W.forEach(function (w, i) { var b = U.make('button', '', g); b.type = 'button'; b.setAttribute('role', 'tab'); b.textContent = w[0]; b.addEventListener('click', function () { g.querySelectorAll('button').forEach(function (x, j) { x.setAttribute('aria-selected', x === b); x.classList.toggle('fx-past', j < i); }); p.innerHTML = '<b>Jour ' + (i + 1) + '</b><ul>' + w[1].split(', ').map(function (a, j) { return '<li style="--fx-i:' + j + '">' + a + '</li>'; }).join('') + '</ul>'; }); if (i === k) b.click(); });
    }
  });

  // Le compteur de congés : pris, posés, restants
  FX.register('leave-balance', {
    entrance: true,
    setup: function (el) {
      var T = U.num(el, 'fxTotal', 25), taken = U.num(el, 'fxTaken', 11), planned = U.num(el, 'fxPlanned', 5);
      el.innerHTML = '<div class="fx-lvb"><i class="fx-lvb-t"></i><i class="fx-lvb-p"></i></div><dl></dl><div class="fx-lvb-f"><input type="number" min="1" max="10" value="2" aria-label="Jours à poser"><button type="button">Poser</button></div>';
      var dl = el.querySelector('dl'), i = el.querySelector('input');
      var draw = function () { var r = T - taken - planned; el.style.setProperty('--fx-t', taken / T); el.style.setProperty('--fx-p', planned / T); dl.innerHTML = '<div><dt>Pris</dt><dd>' + taken + '</dd></div><div><dt>Posés</dt><dd>' + planned + '</dd></div><div class="fx-lvb-r"><dt>Restants</dt><dd>' + r + '</dd></div>'; i.max = r; };
      el.querySelector('button').addEventListener('click', function () { var n = Math.min(+i.value, T - taken - planned); if (n > 0) { planned += n; draw(); el.querySelector('.fx-lvb-r dd').classList.add('fx-go'); } });
      draw();
    }
  });

  // Qui est au bureau cette semaine ?
  FX.register('team-presence', {
    setup: function (el) {
      var D = ['L', 'M', 'M', 'J', 'V'], P = (el.dataset.fxItems || 'Lou:BTBBA|Noé:TBBTB|Sami:BBTBT|Inès:AABBT').split('|').map(function (r) { return r.split(':'); }), N = { B: 'Bureau', T: 'Télétravail', A: 'Absent' }, today = (new Date().getDay() + 6) % 7;
      el.innerHTML = '<table><tr><th></th>' + D.map(function (d, i) { return '<th class="' + (i === today ? 'fx-today' : '') + '">' + d + '</th>'; }).join('') + '</tr>' + P.map(function (p, r) { return '<tr><th>' + p[0] + '</th>' + p[1].split('').map(function (c, i) { return '<td><span class="fx-tp' + c + '" style="--fx-i:' + (r * 5 + i) + '" title="' + N[c] + '" aria-label="' + p[0] + ', ' + ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi'][i] + ' : ' + N[c] + '"></span></td>'; }).join('') + '</tr>'; }).join('') + '<tr class="fx-tp-n"><th>Bureau</th>' + D.map(function (d, i) { return '<td>' + P.filter(function (p) { return p[1][i] === 'B'; }).length + '</td>'; }).join('') + '</tr></table><div class="fx-tp-l"><span class="fx-tpB"></span>Bureau <span class="fx-tpT"></span>Télétravail <span class="fx-tpA"></span>Absent</div>';
    }
  });

  // Un anniversaire d'arrivée dans l'équipe
  FX.register('work-anniversary', {
    entrance: true,
    setup: function (el) {
      var n = U.num(el, 'fxYears', 5), who = el.dataset.fxName || 'Inès';
      el.innerHTML = '<div class="fx-wan"><b>' + n + '</b><small>an' + (n > 1 ? 's' : '') + '</small></div><p><strong>Joyeux anniversaire d\'équipe, ' + who + ' !</strong><span>' + (el.dataset.fxMessage || 'Merci pour ta bonne humeur et tes idées.') + '</span></p>' + Array.from({ length: 10 }, function (_, i) { return '<i style="--fx-a:' + i * 36 + 'deg;--fx-c:' + ['#ff6a3d', '#ffd166', '#2eaf63', '#2d6fd2', '#b36bd4'][i % 5] + '" aria-hidden="true"></i>'; }).join('');
    }
  });

  // Un mur de remerciements entre collègues
  FX.register('kudos-wall', {
    setup: function (el) {
      var K = (el.dataset.fxItems || 'Lou → Noé:Merci pour l\'aide sur la démo !:4|Sami → Inès:Ton atelier était génial.:7|Inès → l\'équipe:Bravo pour le lancement !:12').split('|').map(function (r) { var p = r.split(':'); return { w: p[0], t: p[1], n: +p[2], me: false }; });
      el.innerHTML = '<ul></ul>';
      var ul = el.querySelector('ul');
      K.forEach(function (k, i) { var li = U.make('li', '', ul); li.style.setProperty('--fx-i', i); li.innerHTML = '<small>' + k.w + '</small><p>' + k.t + '</p><button type="button" aria-pressed="false">👏 <b>' + k.n + '</b></button>'; var b = li.querySelector('button'); b.setAttribute('aria-label', 'Applaudir ce remerciement, ' + k.n + ' applaudissements'); b.addEventListener('click', function () { k.me = !k.me; k.n += k.me ? 1 : -1; b.querySelector('b').textContent = k.n; b.setAttribute('aria-pressed', k.me); b.setAttribute('aria-label', 'Applaudir ce remerciement, ' + k.n + ' applaudissements'); b.classList.remove('fx-go'); void b.offsetWidth; if (k.me) b.classList.add('fx-go'); }); });
    }
  });

  // Le baromètre de la semaine : comment ça va ?
  FX.register('pulse-survey', {
    setup: function (el) {
      var avg = U.num(el, 'fxAverage', 3.6), E = ['😫', '😕', '😐', '🙂', '😄'];
      el.innerHTML = '<p>Comment s\'est passée votre semaine ?</p><input type="range" min="1" max="5" value="3" aria-label="Votre humeur, de 1 à 5"><div class="fx-pls"><b aria-hidden="true"></b><span></span></div><button type="button">Envoyer anonymement</button><output aria-live="polite"></output>';
      var r = el.querySelector('input'), e = el.querySelector('.fx-pls b'), s = el.querySelector('.fx-pls span'), o = el.querySelector('output');
      var upd = function () { e.textContent = E[r.value - 1]; s.textContent = ['Difficile', 'Moyen bof', 'Correct', 'Bien', 'Excellent'][r.value - 1]; e.classList.remove('fx-go'); void e.offsetWidth; e.classList.add('fx-go'); };
      r.addEventListener('input', upd);
      el.querySelector('button').addEventListener('click', function () { o.innerHTML = 'Merci ! Moyenne de l\'équipe : <b>' + String(avg).replace('.', ',') + ' / 5</b> (vous : ' + r.value + ')'; el.style.setProperty('--fx-avg', (avg - 1) / 4); el.classList.add('fx-sent'); });
      upd();
    }
  });

  // Un CV balayé rubrique par rubrique
  FX.register('cv-scan', {
    entrance: true,
    setup: function (el) {
      var S = [['Expérience', 3, '#2d6fd2'], ['Formation', 2, '#2eaf63'], ['Compétences', 2, '#e8930c']];
      el.innerHTML = '<div class="fx-cvs"><i class="fx-cvs-l"></i><header><b></b><span></span></header>' + S.map(function (s, i) { return '<section style="--fx-c:' + s[2] + ';--fx-i:' + i + '"><em>' + s[0] + '</em>' + Array.from({ length: s[1] }, function () { return '<u></u>'; }).join('') + '</section>'; }).join('') + '</div><ul>' + S.map(function (s, i) { return '<li style="--fx-c:' + s[2] + ';--fx-i:' + i + '">' + s[0] + ' repérée</li>'; }).join('') + '</ul>';
    }
  });

  // Les avantages du poste, carte par carte
  FX.register('benefits-flip', {
    setup: function (el) {
      var B = JSON.parse(el.dataset.fxData || '[["🏡","Télétravail","2 jours par semaine, équipement fourni"],["🍽️","Repas","Titres-restaurant pris en charge à 60 %"],["🚲","Mobilité","Forfait vélo et transports"],["📚","Formation","5 jours par an au choix"]]');
      el.innerHTML = B.map(function (b, i) { return '<button type="button" class="fx-bnf" style="--fx-i:' + i + '" aria-label="' + b[1] + '. Retourner pour le détail"><span class="fx-bnf-f"><i aria-hidden="true">' + b[0] + '</i><b>' + b[1] + '</b></span><span class="fx-bnf-b">' + b[2] + '</span></button>'; }).join('') + '<small>Avantages fictifs</small>';
      el.querySelectorAll('.fx-bnf').forEach(function (c, i) { c.addEventListener('click', function () { var t = c.classList.toggle('fx-turn'); c.setAttribute('aria-label', t ? B[i][1] + ' : ' + B[i][2] : B[i][1] + '. Retourner pour le détail'); }); });
    }
  });

  // Échanger son créneau avec un collègue
  FX.register('shift-swap', {
    setup: function (el) {
      var A = ['Vous', 'Samedi 9 h – 13 h'], B = [['Noé', 'Dimanche 9 h – 13 h'], ['Lou', 'Samedi 14 h – 18 h'], ['Sami', 'Lundi 18 h – 22 h']];
      el.innerHTML = '<div class="fx-shs"><div class="fx-shs-a"><small>' + A[0] + '</small><b>' + A[1] + '</b></div><i aria-hidden="true">⇄</i><div class="fx-shs-b"><small></small><b>Choisissez…</b></div></div><div class="fx-shs-l" role="radiogroup" aria-label="Créneau à prendre"></div><button type="button" disabled>Proposer l\'échange</button><p aria-live="polite"></p>';
      var bb = el.querySelector('.fx-shs-b'), g = el.querySelector('.fx-shs-l'), go = el.querySelector('button'), p = el.querySelector('p'), cur;
      B.forEach(function (x) { var b = U.make('button', '', g); b.type = 'button'; b.setAttribute('role', 'radio'); b.innerHTML = '<b>' + x[0] + '</b> ' + x[1]; b.addEventListener('click', function () { cur = x; g.querySelectorAll('button').forEach(function (y) { y.setAttribute('aria-checked', y === b); }); bb.querySelector('small').textContent = x[0]; bb.querySelector('b').textContent = x[1]; go.disabled = false; el.classList.remove('fx-done'); p.textContent = ''; }); });
      go.addEventListener('click', function () { go.disabled = true; p.textContent = 'Demande envoyée à ' + cur[0] + '…'; setTimeout(function () { el.classList.add('fx-done'); var t = A[1]; A[1] = cur[1]; cur[1] = t; el.querySelector('.fx-shs-a b').textContent = A[1]; bb.querySelector('b').textContent = cur[1]; p.textContent = '✓ ' + cur[0] + ' a accepté (simulation). Planning mis à jour.'; }, U.reduced ? 100 : 1200); });
    }
  });

  // Une cooptation suivie jusqu'à la prime
  FX.register('referral-reward', {
    setup: function (el) {
      var S = ['Recommandation envoyée', 'Entretien', 'Embauche', 'Période d\'essai validée'], k = U.num(el, 'fxStep', 1), prime = el.dataset.fxReward || '800 €';
      el.innerHTML = '<p>Vous avez recommandé <b>' + (el.dataset.fxName || 'Sacha') + '</b></p><ol></ol><div class="fx-rfr" aria-live="polite"></div>';
      var ol = el.querySelector('ol'), r = el.querySelector('.fx-rfr');
      el._fxSet = function (n) { k = Math.min(n, S.length); ol.innerHTML = S.map(function (s, i) { return '<li class="' + (i < k ? 'fx-done' : '') + '">' + s + '</li>'; }).join(''); el.style.setProperty('--fx-p', k / S.length); r.innerHTML = k >= S.length ? '🎁 Prime de cooptation : <b>' + prime + '</b> débloquée !' : 'Prime de <b>' + prime + '</b> après la période d\'essai'; el.classList.toggle('fx-won', k >= S.length); };
      el._fxSet(k);
    },
    trigger: function (el) { el._fxSet(el.querySelectorAll('.fx-done').length + 1); }
  });

  // Un parcours de formation, module après module
  FX.register('training-path', {
    setup: function (el) {
      var M = (el.dataset.fxItems || 'Bienvenue:1|Sécurité:1|Outils:0|Relation client:0|Cas pratique:0').split('|').map(function (r) { var p = r.split(':'); return [p[0], p[1] === '1']; });
      el.innerHTML = '<ol></ol><p aria-live="polite"></p>';
      var ol = el.querySelector('ol'), p = el.querySelector('p');
      var draw = function () { var n = M.filter(function (m) { return m[1]; }).length, nx = M.findIndex(function (m) { return !m[1]; }); ol.innerHTML = M.map(function (m, i) { return '<li class="' + (m[1] ? 'fx-done' : i === nx ? 'fx-next' : '') + '"><button type="button"' + (i > nx && nx >= 0 ? ' disabled' : '') + ' aria-pressed="' + m[1] + '"><i aria-hidden="true">' + (m[1] ? '✓' : i + 1) + '</i>' + m[0] + '</button></li>'; }).join(''); p.innerHTML = n === M.length ? '🏅 Badge « Prêt·e à démarrer » obtenu !' : n + ' module' + (n > 1 ? 's' : '') + ' sur ' + M.length + ' · prochain : <b>' + M[nx][0] + '</b>'; ol.querySelectorAll('button').forEach(function (b, i) { b.addEventListener('click', function () { M[i][1] = !M[i][1]; if (!M[i][1]) for (var j = i + 1; j < M.length; j++) M[j][1] = false; draw(); }); }); };
      draw();
    }
  });

  // L'évolution des effectifs, équipe par équipe
  FX.register('headcount-bars', {
    entrance: true,
    setup: function (el) {
      var Y = JSON.parse(el.dataset.fxData || '[["2023",[6,4,2]],["2024",[8,5,3]],["2025",[10,7,3]],["2026",[12,8,5]]]'), T = ['Produit', 'Ventes', 'Support'], C = ['#2d6fd2', '#ff6a3d', '#2eaf63'], M = Math.max.apply(null, Y.map(function (y) { return y[1].reduce(function (a, b) { return a + b; }); }));
      el.innerHTML = '<div class="fx-hcb">' + Y.map(function (y, i) { var t = y[1].reduce(function (a, b) { return a + b; }); return '<div style="--fx-i:' + i + '"><b>' + t + '</b><span style="height:' + t / M * 100 + '%">' + y[1].map(function (v, j) { return '<i style="flex:' + v + ';background:' + C[j] + '" title="' + T[j] + ' : ' + v + '"></i>'; }).join('') + '</span><small>' + y[0] + '</small></div>'; }).join('') + '</div><div class="fx-hcb-l">' + T.map(function (t, j) { return '<span><i style="background:' + C[j] + '"></i>' + t + '</span>'; }).join('') + '</div><small>Effectifs fictifs</small>';
    }
  });

  // Son regard sur soi, et celui de l'équipe
  FX.register('feedback-compare', {
    entrance: true,
    setup: function (el) {
      var C = (el.dataset.fxItems || 'Communication:3:4.2|Organisation:4:3.1|Entraide:4:4.5|Prise d\'initiative:2:3.6').split('|').map(function (r) { var p = r.split(':'); return [p[0], +p[1], +p[2]]; });
      el.innerHTML = C.map(function (c, i) { var d = c[2] - c[1]; return '<div style="--fx-sv:' + (c[1] - 1) / 4 + ';--fx-tv:' + (c[2] - 1) / 4 + ';--fx-i:' + i + '"><span>' + c[0] + (Math.abs(d) >= 1 ? ' <em>' + (d > 0 ? 'vous vous sous-estimez' : 'écart à discuter') + '</em>' : '') + '</span><i><b class="fx-fbc-s" title="Vous : ' + c[1] + '"></b><b class="fx-fbc-t" title="Équipe : ' + c[2] + '"></b></i></div>'; }).join('') + '<p><b class="fx-fbc-s"></b> Vous <b class="fx-fbc-t"></b> Équipe (moyenne) · sur 5, fictif</p>';
    }
  });

  // Une feuille de temps de la semaine
  FX.register('timesheet-week', {
    setup: function (el) {
      var D = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven'], H = (el.dataset.fxItems || '7.5|8|7|9|6').split('|').map(Number), base = U.num(el, 'fxContract', 35);
      el.innerHTML = '<div class="fx-tsw">' + D.map(function (d, i) { return '<label><span>' + d + '</span><input type="number" min="0" max="12" step=".5" value="' + H[i] + '" aria-label="Heures du ' + d + '"><i></i></label>'; }).join('') + '</div><p aria-live="polite"></p>';
      var I = el.querySelectorAll('input'), B = el.querySelectorAll('.fx-tsw i'), p = el.querySelector('p');
      var run = function () { var t = 0; I.forEach(function (x, i) { var v = +x.value || 0; t += v; B[i].style.height = Math.min(1, v / 10) * 100 + '%'; B[i].classList.toggle('fx-long', v > 8); }); var d = t - base; p.innerHTML = 'Total : <b>' + String(t).replace('.', ',') + ' h</b> / ' + base + ' h' + (d > 0 ? ' · <span class="fx-ot">+' + String(d).replace('.', ',') + ' h supplémentaires</span>' : d < 0 ? ' · ' + String(-d).replace('.', ',') + ' h à compléter' : ' · pile !'); };
      I.forEach(function (x) { x.addEventListener('input', run); });
      run();
    }
  });

  // Du brut au net, en une barre
  FX.register('payslip-breakdown', {
    setup: function (el) {
      var rate = U.num(el, 'fxRate', 22);
      el.innerHTML = '<label>Salaire brut mensuel <input type="number" min="0" step="100" value="' + U.num(el, 'fxGross', 2800) + '"> €</label><div class="fx-psb"><i class="fx-psb-n"></i><i class="fx-psb-c"></i></div><dl></dl><small>Taux de cotisations simplifié et fictif (' + rate + ' %) : un vrai bulletin dépend de nombreux paramètres.</small>';
      var i = el.querySelector('input'), N = el.querySelector('.fx-psb-n'), C = el.querySelector('.fx-psb-c'), dl = el.querySelector('dl'), f = function (v) { return Math.round(v).toLocaleString('fr-FR') + ' €'; };
      var run = function () { var g = +i.value || 0, c = g * rate / 100; N.style.flex = 100 - rate; C.style.flex = rate; dl.innerHTML = '<div><dt>Cotisations</dt><dd>− ' + f(c) + '</dd></div><div class="fx-psb-net"><dt>Net avant impôt</dt><dd>' + f(g - c) + '</dd></div>'; dl.querySelector('.fx-psb-net dd').classList.add('fx-go'); };
      i.addEventListener('input', run);
      run();
    }
  });

  // Créer une alerte emploi selon ses critères
  FX.register('job-alerts', {
    setup: function (el) {
      var G = { 'Métier': ['Design', 'Développement', 'Marketing'], 'Lieu': ['Nantes', 'Lyon', 'Télétravail'], 'Contrat': ['CDI', 'Alternance'] };
      el.innerHTML = Object.keys(G).map(function (k) { return '<fieldset><legend>' + k + '</legend>' + G[k].map(function (v) { return '<button type="button" aria-pressed="false">' + v + '</button>'; }).join('') + '</fieldset>'; }).join('') + '<p aria-live="polite"></p><button type="button" class="fx-jba-s">Créer l\'alerte</button>';
      var p = el.querySelector('p'), s = el.querySelector('.fx-jba-s');
      var run = function () { var on = [].map.call(el.querySelectorAll('fieldset [aria-pressed="true"]'), function (b) { return b.textContent; }); var n = on.length ? Math.max(1, Math.round(48 / Math.pow(1.8, on.length))) : 0; p.innerHTML = on.length ? '≈ <b>' + n + '</b> offre' + (n > 1 ? 's' : '') + ' par semaine : ' + on.join(' · ') + ' <small>(estimation fictive)</small>' : 'Choisissez au moins un critère'; s.disabled = !on.length; };
      el.querySelectorAll('fieldset button').forEach(function (b) { b.addEventListener('click', function () { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); run(); }); });
      s.addEventListener('click', function () { s.textContent = '🔔 Alerte créée'; s.classList.add('fx-go'); el.dispatchEvent(new CustomEvent('fx:alert', { bubbles: true })); });
      run();
    }
  });

  // Combien de jours en télétravail ? La semaine se redessine
  FX.register('remote-days', {
    setup: function (el) {
      var D = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven'], pick = [4, 0, 2, 3, 1];
      el.innerHTML = '<label>Jours de télétravail <input type="range" min="0" max="3" value="' + U.num(el, 'fxDays', 2) + '"> <b></b></label><div class="fx-rmd">' + D.map(function (d) { return '<span><i aria-hidden="true"></i>' + d + '</span>'; }).join('') + '</div><p aria-live="polite"></p>';
      var r = el.querySelector('input'), b = el.querySelector('label b'), S = el.querySelectorAll('.fx-rmd span'), p = el.querySelector('p');
      var run = function () { var n = +r.value, home = pick.slice(0, n); b.textContent = n; S.forEach(function (s, i) { var h = home.indexOf(i) >= 0; s.classList.toggle('fx-home', h); s.querySelector('i').textContent = h ? '🏡' : '🏢'; s.setAttribute('aria-label', D[i] + ' : ' + (h ? 'télétravail' : 'bureau')); }); p.textContent = (5 - n) + ' jour' + (5 - n > 1 ? 's' : '') + ' au bureau, ' + n + ' à distance (exemple de répartition)'; };
      r.addEventListener('input', run);
      run();
    }
  });

  // Les valeurs de l'équipe, chacune avec une preuve
  FX.register('culture-values', {
    setup: function (el) {
      var V = JSON.parse(el.dataset.fxData || '[["Transparence","Les salaires sont publiés en interne."],["Entraide","Chaque recrue a un binôme pendant trois mois."],["Équilibre","Pas de réunion après 17 h."],["Curiosité","Un vendredi par mois pour apprendre."]]'), k = 0;
      el.innerHTML = '<div class="fx-cuv" aria-live="polite"></div><div class="fx-cuv-n">' + V.map(function (v, i) { return '<button type="button" aria-label="' + v[0] + '"></button>'; }).join('') + '</div>';
      var box = el.querySelector('.fx-cuv'), N = el.querySelectorAll('.fx-cuv-n button');
      var show = function (i) { k = i; box.innerHTML = '<b>' + V[k][0] + '</b><p>' + V[k][1] + '</p>'; box.classList.remove('fx-go'); void box.offsetWidth; box.classList.add('fx-go'); N.forEach(function (n, j) { n.setAttribute('aria-current', j === k); }); };
      N.forEach(function (n, i) { n.addEventListener('click', function () { show(i); }); });
      el._fxNext = function () { show((k + 1) % V.length); };
      setInterval(function () { if (!U.reduced && !el.matches(':hover, :focus-within')) el._fxNext(); }, 3500);
      show(0);
    },
    trigger: function (el) { el._fxNext(); }
  });

  // Réserver son bureau sur le plan de l'étage
  FX.register('desk-booking', {
    setup: function (el) {
      var D = (el.dataset.fxItems || '0110|1001|0010').split('|'), mine = null;
      el.innerHTML = '<div class="fx-dkb">' + D.map(function (r, y) { return '<div>' + r.split('').map(function (c, x) { var n = String.fromCharCode(65 + y) + (x + 1); return '<button type="button"' + (c === '1' ? ' disabled aria-label="Poste ' + n + ', occupé"' : ' aria-pressed="false" aria-label="Poste ' + n + ', libre"') + ' data-n="' + n + '">' + n + '</button>'; }).join('') + '</div>'; }).join('') + '</div><p aria-live="polite">Choisissez un poste libre pour demain</p>';
      var p = el.querySelector('p');
      el.querySelectorAll('.fx-dkb button:not(:disabled)').forEach(function (b) { b.addEventListener('click', function () { if (mine) mine.setAttribute('aria-pressed', 'false'); mine = mine === b ? null : b; if (mine) { b.setAttribute('aria-pressed', 'true'); p.innerHTML = '✓ Poste <b>' + b.dataset.n + '</b> réservé pour demain'; } else p.textContent = 'Réservation annulée'; }); });
    }
  });

  // Une grille d'évolution, du premier niveau au dernier
  FX.register('career-ladder', {
    setup: function (el) {
      var L = JSON.parse(el.dataset.fxData || '[["Junior","Réalise des tâches définies avec un accompagnement."],["Confirmé","Mène ses sujets en autonomie."],["Senior","Guide les autres et anticipe les problèmes."],["Référent","Fait progresser toute l\'équipe sur son domaine."]]'), k = U.num(el, 'fxLevel', 1);
      el.innerHTML = '<ol></ol><div class="fx-crl" aria-live="polite"></div>';
      var ol = el.querySelector('ol'), d = el.querySelector('.fx-crl');
      L.slice().reverse().forEach(function (l, r) { var i = L.length - 1 - r, li = U.make('li', i < k ? 'fx-past' : i === k ? 'fx-cur' : '', ol), b = U.make('button', '', li); b.type = 'button'; b.innerHTML = '<span>' + (i + 1) + '</span>' + l[0] + (i === k ? ' <em>vous êtes ici</em>' : ''); b.style.setProperty('--fx-i', i); b.addEventListener('click', function () { ol.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); d.innerHTML = '<b>' + l[0] + '</b> · ' + l[1]; }); if (i === k + 1 || (i === k && k === L.length - 1)) setTimeout(function () { b.click(); }); });
    }
  });
})(window.FX);
