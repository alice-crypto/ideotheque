/* Pack 53 — Logiciels en ligne */
(function (FX) {
  'use strict';
  var U = FX.util;

  // Le prix selon le nombre d'utilisateurs, palier par palier
  FX.register('seat-pricing', {
    setup: function (el) {
      var T = [[1, 12], [10, 10], [50, 8]];
      el.innerHTML = '<label>Utilisateurs <input type="range" min="1" max="100" value="' + U.num(el, 'fxSeats', 12) + '"> <b></b></label><div class="fx-stp">' + T.map(function (t, i) { return '<span data-i="' + i + '">dès ' + t[0] + ' · ' + t[1] + ' €</span>'; }).join('') + '</div><p aria-live="polite"></p><small>Par utilisateur et par mois, hors taxes · tarifs fictifs</small>';
      var r = el.querySelector('input'), b = el.querySelector('label b'), S = el.querySelectorAll('.fx-stp span'), p = el.querySelector('p'), last = 0;
      var run = function () { var n = +r.value, k = 0; T.forEach(function (t, i) { if (n >= t[0]) k = i; }); var tot = n * T[k][1]; b.textContent = n; S.forEach(function (s, i) { s.classList.toggle('fx-on', i === k); }); p.innerHTML = '<strong>' + tot.toLocaleString('fr-FR') + ' €</strong> / mois'; if (k !== last) { p.classList.remove('fx-go'); void p.offsetWidth; p.classList.add('fx-go'); last = k; } };
      r.addEventListener('input', run);
      run();
    }
  });

  // Comparer les offres, fonction par fonction
  FX.register('plan-compare', {
    setup: function (el) {
      var P = ['Solo', 'Équipe', 'Entreprise'], F = (el.dataset.fxItems || 'Projets illimités:011|Partage d\'écran:111|Historique 1 an:011|Connexion unique (SSO):001|Support prioritaire:001').split('|').map(function (r) { var p = r.split(':'); return [p[0], p[1]]; });
      el.innerHTML = '<table><thead><tr><th></th>' + P.map(function (p, i) { return '<th><button type="button" data-c="' + i + '">' + p + '</button></th>'; }).join('') + '</tr></thead><tbody>' + F.map(function (f) { return '<tr><th>' + f[0] + '</th>' + f[1].split('').map(function (v, i) { return '<td data-c="' + i + '">' + (v === '1' ? '<span aria-label="inclus">✓</span>' : '<span aria-label="non inclus">–</span>') + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>';
      var pick = function (c) { el.querySelectorAll('[data-c]').forEach(function (x) { x.classList.toggle('fx-on', x.dataset.c === c); }); el.querySelectorAll('thead button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.c === c); }); };
      el.querySelectorAll('thead button').forEach(function (b) { b.addEventListener('click', function () { pick(b.dataset.c); }); b.addEventListener('mouseenter', function () { pick(b.dataset.c); }); });
      pick('1');
    }
  });

  // La consommation de son forfait, quota par quota
  FX.register('usage-quota', {
    entrance: true,
    setup: function (el) {
      var Q = (el.dataset.fxItems || 'Appels d\'API:8420:10000:|Stockage:3.1:5: Go|Membres:5:5:').split('|').map(function (r) { var p = r.split(':'); return [p[0], +p[1], +p[2], p[3]]; });
      el.innerHTML = Q.map(function (q, i) { var r = q[1] / q[2], s = r >= 1 ? 'full' : r >= .8 ? 'warn' : 'ok'; return '<div class="fx-uq-' + s + '" style="--fx-q:' + Math.min(1, r) + ';--fx-i:' + i + '"><span>' + q[0] + '</span><em>' + q[1].toLocaleString('fr-FR') + ' / ' + q[2].toLocaleString('fr-FR') + q[3] + '</em><i></i>' + (s !== 'ok' ? '<small>' + (s === 'full' ? 'Limite atteinte' : 'Bientôt atteinte') + '</small>' : '') + '</div>'; }).join('') + '<a href="#">Augmenter mes limites</a>';
    }
  });

  // Connecter ses outils, un interrupteur à la fois
  FX.register('integration-toggles', {
    setup: function (el) {
      var I = (el.dataset.fxItems || 'Agenda:#2d6fd2:1|Messagerie:#6b4fa0:0|Stockage:#2eaf63:0|Facturation:#ff6a3d:0').split('|').map(function (r) { return r.split(':'); });
      el.innerHTML = '<ul>' + I.map(function (x) { return '<li><i style="background:' + x[1] + '" aria-hidden="true">' + x[0][0] + '</i><span><b>' + x[0] + '</b><small></small></span><button type="button" role="switch" aria-checked="' + (x[2] === '1') + '" aria-label="' + x[0] + '"></button></li>'; }).join('') + '</ul><small>Services génériques, fictifs</small>';
      el.querySelectorAll('li').forEach(function (li) { var b = li.querySelector('button'), s = li.querySelector('span small'); var lab = function () { s.textContent = b.getAttribute('aria-checked') === 'true' ? 'Connecté' : 'Non connecté'; }; b.addEventListener('click', function () { if (b.getAttribute('aria-checked') === 'true') { b.setAttribute('aria-checked', 'false'); lab(); return; } li.classList.add('fx-load'); s.textContent = 'Connexion…'; setTimeout(function () { li.classList.remove('fx-load'); b.setAttribute('aria-checked', 'true'); lab(); }, U.reduced ? 100 : 900); }); lab(); });
    }
  });

  // Les notes de version, filtrées par type
  FX.register('release-tags', {
    setup: function (el) {
      var N = (el.dataset.fxItems || 'Nouveau:Export en PDF des rapports|Corrigé:Le tri des colonnes respecte les accents|Amélioré:Recherche deux fois plus rapide|Nouveau:Mode sombre|Corrigé:Notification envoyée en double').split('|').map(function (r) { return r.split(':'); }), C = { Nouveau: '#2eaf63', 'Amélioré': '#2d6fd2', 'Corrigé': '#e8930c' };
      el.innerHTML = '<div class="fx-rlt" role="group" aria-label="Type"><button type="button" aria-pressed="true">Tout</button>' + Object.keys(C).map(function (k) { return '<button type="button" aria-pressed="false" style="--fx-c:' + C[k] + '">' + k + '</button>'; }).join('') + '</div><ul aria-live="polite"></ul><small>Version 4.2 · notes fictives</small>';
      var ul = el.querySelector('ul');
      var draw = function (f) { ul.innerHTML = N.filter(function (n) { return f === 'Tout' || n[0] === f; }).map(function (n, i) { return '<li style="--fx-c:' + C[n[0]] + ';--fx-i:' + i + '"><em>' + n[0] + '</em>' + n[1] + '</li>'; }).join(''); };
      el.querySelectorAll('.fx-rlt button').forEach(function (b) { b.addEventListener('click', function () { el.querySelectorAll('.fx-rlt button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); draw(b.textContent); }); });
      draw('Tout');
    }
  });

  // La page d'état d'un service, jour par jour
  FX.register('status-bars', {
    setup: function (el) {
      var S = JSON.parse(el.dataset.fxData || '[["Application",[12,27]],["API",[5]],["Paiements",[]]]'), N = 30;
      el.innerHTML = S.map(function (s) { var h = ''; for (var i = 0; i < N; i++) { var bad = s[1].indexOf(i) >= 0; h += '<i class="' + (bad ? 'fx-inc' : '') + '" style="--fx-i:' + i + '" title="Jour ' + (i + 1) + ' : ' + (bad ? 'incident' : 'opérationnel') + '"></i>'; } return '<div><p><b>' + s[0] + '</b><span>' + (100 - s[1].length * .12).toFixed(2).replace('.', ',') + ' %</span></p><div class="fx-stb">' + h + '</div></div>'; }).join('') + '<small>30 derniers jours · données fictives</small>';
      el.setAttribute('aria-label', 'État des services');
    }
  });

  // Les jours restants de la période d'essai
  FX.register('trial-countdown', {
    entrance: true,
    setup: function (el) {
      var d = U.num(el, 'fxDays', 4), T = U.num(el, 'fxTotal', 14);
      el.dataset.fxState = d <= 0 ? 'over' : d <= 3 ? 'soon' : 'ok';
      el.style.setProperty('--fx-q', Math.max(0, d) / T);
      el.innerHTML = '<div class="fx-trc"><i></i></div><p>' + (d <= 0 ? 'Votre essai est terminé.' : 'Plus que <b>' + d + ' jour' + (d > 1 ? 's' : '') + '</b> d\'essai gratuit') + '</p><a href="#">Choisir une offre</a><small>Aucun prélèvement automatique à la fin de l\'essai.</small>';
    }
  });

  // Les premiers pas dans un produit, cochés un à un
  FX.register('setup-checklist', {
    setup: function (el) {
      var S = (el.dataset.fxItems || 'Créer son espace:1|Inviter un collègue:0|Importer ses données:0|Activer les notifications:0').split('|').map(function (r) { var p = r.split(':'); return [p[0], p[1] === '1']; });
      el.innerHTML = '<div class="fx-scl"><b>Bien démarrer</b><span></span></div><div class="fx-scl-b"><i></i></div><ul></ul>';
      var ul = el.querySelector('ul'), sp = el.querySelector('.fx-scl span');
      var draw = function () { var n = S.filter(function (s) { return s[1]; }).length; el.style.setProperty('--fx-q', n / S.length); sp.textContent = n === S.length ? '🎉 Terminé !' : n + ' / ' + S.length; el.classList.toggle('fx-done', n === S.length); };
      S.forEach(function (s) { var li = U.make('li', '', ul); li.innerHTML = '<label><input type="checkbox"' + (s[1] ? ' checked' : '') + '><span>' + s[0] + '</span></label>'; li.querySelector('input').addEventListener('change', function (e) { s[1] = e.target.checked; draw(); }); });
      draw();
    }
  });

  // Une clé d'API masquée, à révéler, copier ou renouveler
  FX.register('api-key-reveal', {
    setup: function (el) {
      var gen = function () { var c = 'abcdefghijkmnpqrstuvwxyz23456789', s = 'demo_'; for (var i = 0; i < 24; i++) s += c[Math.floor(Math.random() * c.length)]; return s; }, key = gen(), shown = false;
      el.innerHTML = '<code></code><div><button type="button" data-a="v" aria-pressed="false">Afficher</button><button type="button" data-a="c">Copier</button><button type="button" data-a="r">Renouveler</button></div><small aria-live="polite">Clé de démonstration, sans valeur</small>';
      var code = el.querySelector('code'), s = el.querySelector('small');
      var draw = function () { code.textContent = shown ? key : key.slice(0, 5) + '•'.repeat(16) + key.slice(-3); };
      el.querySelector('div').addEventListener('click', function (e) {
        var a = e.target.dataset.a; if (!a) return;
        if (a === 'v') { shown = !shown; e.target.setAttribute('aria-pressed', shown); e.target.textContent = shown ? 'Masquer' : 'Afficher'; }
        if (a === 'c') { if (navigator.clipboard) navigator.clipboard.writeText(key).catch(function () {}); s.textContent = 'Clé copiée'; }
        if (a === 'r') { if (e.target.dataset.sure) { key = gen(); delete e.target.dataset.sure; e.target.textContent = 'Renouveler'; s.textContent = 'Nouvelle clé générée : l\'ancienne ne fonctionne plus.'; code.classList.remove('fx-go'); void code.offsetWidth; code.classList.add('fx-go'); } else { e.target.dataset.sure = 1; e.target.textContent = 'Confirmer ?'; s.textContent = 'L\'ancienne clé cessera de fonctionner.'; } }
        draw();
      });
      draw();
    }
  });

  // Tester un webhook et lire son journal
  FX.register('webhook-log', {
    setup: function (el) {
      var E = ['commande.créée', 'paiement.reçu', 'client.mis_à_jour'], n = 0;
      el.innerHTML = '<div class="fx-whl-c"><select aria-label="Événement">' + E.map(function (e) { return '<option>' + e + '</option>'; }).join('') + '</select><button type="button">Envoyer un test</button></div><ol aria-live="polite"></ol>';
      var sel = el.querySelector('select'), b = el.querySelector('button'), ol = el.querySelector('ol');
      b.addEventListener('click', function () {
        var li = document.createElement('li'), t = new Date().toLocaleTimeString('fr-FR');
        li.className = 'fx-wait'; li.innerHTML = '<time>' + t + '</time><span>' + sel.value + '</span><b>…</b>';
        ol.insertBefore(li, ol.firstChild); while (ol.children.length > 4) ol.lastChild.remove();
        var ok = ++n % 3 !== 0, ms = Math.round(U.rand(80, 400));
        setTimeout(function () { li.className = ok ? 'fx-ok' : 'fx-ko'; li.querySelector('b').textContent = (ok ? '200' : '500') + ' · ' + ms + ' ms'; }, U.reduced ? 50 : ms + 300);
      });
    }
  });

  // Passer à l'offre supérieure, en connaissant le surcoût exact
  FX.register('plan-upgrade', {
    setup: function (el) {
      var A = ['Équipe', 29, ['10 projets', '5 Go']], B = ['Pro', 59, ['Projets illimités', '100 Go', 'Support prioritaire']], d = new Date(), days = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate(), left = days - d.getDate() + 1, pr = (B[1] - A[1]) * left / days;
      el.innerHTML = '<div class="fx-pup"><div><small>Actuelle</small><b>' + A[0] + '</b><span>' + A[1] + ' €/mois</span><ul>' + A[2].map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div><i aria-hidden="true">→</i><div class="fx-pup-n"><small>Nouvelle</small><b>' + B[0] + '</b><span>' + B[1] + ' €/mois</span><ul>' + B[2].map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div></div><p>À payer aujourd\'hui : <b>' + pr.toFixed(2).replace('.', ',') + ' €</b> <small>(' + left + ' jours restants ce mois-ci)</small></p><button type="button">Passer à ' + B[0] + '</button><small aria-live="polite">Tarifs fictifs</small>';
      var b = el.querySelector('button'), s = el.querySelectorAll('small');
      b.addEventListener('click', function () { el.classList.add('fx-done'); b.disabled = true; b.textContent = '✓ Offre ' + B[0] + ' activée'; s[s.length - 1].textContent = 'Changement simulé, aucun paiement.'; });
    }
  });

  // Inviter son équipe : chaque adresse devient une étiquette
  FX.register('invite-chips', {
    setup: function (el) {
      var L = [];
      el.innerHTML = '<div class="fx-ivc"><span class="fx-ivc-l"></span><input type="email" aria-label="Adresse à inviter" placeholder="nom@exemple.fr puis Entrée"></div><select aria-label="Rôle"><option>Membre</option><option>Administrateur</option><option>Lecture seule</option></select><button type="button" disabled>Inviter</button><p aria-live="polite"></p>';
      var box = el.querySelector('.fx-ivc-l'), i = el.querySelector('input'), b = el.querySelector('button'), sel = el.querySelector('select'), p = el.querySelector('p');
      var draw = function () { box.innerHTML = ''; L.forEach(function (m, k) { var c = U.make('span', 'fx-chip', box); c.innerHTML = m + ' <button type="button" aria-label="Retirer ' + m + '">×</button>'; c.querySelector('button').addEventListener('click', function () { L.splice(k, 1); draw(); i.focus(); }); }); b.disabled = !L.length; b.textContent = 'Inviter' + (L.length ? ' ' + L.length + ' personne' + (L.length > 1 ? 's' : '') : ''); };
      i.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); var v = i.value.trim().toLowerCase(); if (!v) return; if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) { p.textContent = 'Adresse invalide : ' + v; i.classList.remove('fx-bad'); void i.offsetWidth; i.classList.add('fx-bad'); return; } if (L.indexOf(v) >= 0) { p.textContent = 'Déjà dans la liste'; return; } L.push(v); i.value = ''; p.textContent = ''; draw(); }
        if (e.key === 'Backspace' && !i.value && L.length) { L.pop(); draw(); }
      });
      b.addEventListener('click', function () { p.textContent = L.length + ' invitation' + (L.length > 1 ? 's' : '') + ' envoyée' + (L.length > 1 ? 's' : '') + ' en tant que « ' + sel.value + ' » (démonstration).'; L = []; draw(); });
    }
  });

  // Passer d'un espace de travail à l'autre
  FX.register('workspace-switcher', {
    setup: function (el) {
      var W = (el.dataset.fxItems || 'Atelier Sel:#ff6a3d:12|Club Voile:#2d6fd2:4|Perso:#2eaf63:1').split('|').map(function (r) { return r.split(':'); }), k = 0, id = 'fxws' + Math.floor(U.rand(1e5, 1e6));
      el.innerHTML = '<button type="button" class="fx-wss" aria-haspopup="listbox" aria-expanded="false" aria-controls="' + id + '"></button><ul role="listbox" id="' + id + '" hidden></ul>';
      var b = el.querySelector('.fx-wss'), ul = el.querySelector('ul');
      var item = function (w) { return '<i style="background:' + w[1] + '">' + w[0][0] + '</i><span><b>' + w[0] + '</b><small>' + w[2] + ' membre' + (w[2] > 1 ? 's' : '') + '</small></span>'; };
      var open = function (o) { ul.hidden = !o; b.setAttribute('aria-expanded', o); if (o) ul.querySelector('[aria-selected="true"]').focus(); };
      var draw = function () { b.innerHTML = item(W[k]) + '<em aria-hidden="true">⌄</em>'; ul.innerHTML = W.map(function (w, i) { return '<li role="option" tabindex="-1" aria-selected="' + (i === k) + '">' + item(w) + '</li>'; }).join(''); ul.querySelectorAll('li').forEach(function (li, i) { li.addEventListener('click', function () { k = i; draw(); open(false); b.focus(); b.classList.remove('fx-go'); void b.offsetWidth; b.classList.add('fx-go'); }); li.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); li.click(); } if (e.key === 'ArrowDown' && li.nextSibling) li.nextSibling.focus(); if (e.key === 'ArrowUp' && li.previousSibling) li.previousSibling.focus(); if (e.key === 'Escape') { open(false); b.focus(); } }); }); };
      b.addEventListener('click', function () { open(ul.hidden); });
      draw();
    }
  });

  // La limite de requêtes à la minute, en direct
  FX.register('rate-limit-gauge', {
    setup: function (el) {
      var L = U.num(el, 'fxLimit', 60), T = [];
      el.innerHTML = '<svg viewBox="0 0 100 56" aria-hidden="true"><path d="M8 50A42 42 0 0 1 92 50" class="fx-rlg-b"/><path d="M8 50A42 42 0 0 1 92 50" class="fx-rlg-v" pathLength="1"/></svg><b aria-live="polite"></b><button type="button">Envoyer 5 requêtes</button><small>Fenêtre glissante d\'une minute · simulation</small>';
      var b = el.querySelector('b');
      var draw = function () { var now = Date.now(); T = T.filter(function (t) { return now - t < 6e4; }); var q = Math.min(1, T.length / L); el.style.setProperty('--fx-q', q); el.dataset.fxState = T.length >= L ? 'over' : q >= .8 ? 'warn' : 'ok'; b.textContent = T.length + ' / ' + L + ' requêtes' + (T.length >= L ? ' · erreur 429, patientez' : ''); };
      el.querySelector('button').addEventListener('click', function () { for (var i = 0; i < 5; i++) T.push(Date.now()); draw(); });
      setInterval(draw, 1000);
      draw();
    }
  });

  // Un export de données, étape par étape
  FX.register('data-export', {
    setup: function (el) {
      var S = ['Préparation', 'Collecte des données', 'Compression', 'Prêt'], fmt = 'CSV';
      el.innerHTML = '<div class="fx-dxp-f" role="radiogroup" aria-label="Format">' + ['CSV', 'JSON'].map(function (f, i) { return '<button type="button" role="radio" aria-checked="' + !i + '">' + f + '</button>'; }).join('') + '</div><button type="button" class="fx-dxp-go">Exporter mes données</button><div class="fx-dxp-b"><i></i></div><p role="status"></p>';
      var go = el.querySelector('.fx-dxp-go'), p = el.querySelector('p');
      el.querySelectorAll('[role=radio]').forEach(function (b) { b.addEventListener('click', function () { fmt = b.textContent; el.querySelectorAll('[role=radio]').forEach(function (x) { x.setAttribute('aria-checked', x === b); }); }); });
      go.addEventListener('click', function () {
        go.disabled = true; var k = 0;
        (function step() { el.style.setProperty('--fx-q', k / (S.length - 1)); p.textContent = S[k] + (k < S.length - 1 ? '…' : ''); if (k < S.length - 1) { k++; setTimeout(step, U.reduced ? 100 : 700); } else { var a = document.createElement('a'), data = fmt === 'CSV' ? 'nom;ville\nExemple;Nantes\n' : '[{"nom":"Exemple","ville":"Nantes"}]'; a.href = URL.createObjectURL(new Blob([data], { type: 'text/plain' })); a.download = 'export-demo.' + fmt.toLowerCase(); a.textContent = 'Télécharger export-demo.' + fmt.toLowerCase(); p.textContent = ''; p.appendChild(a); el.classList.add('fx-done'); go.disabled = false; } })();
      });
    }
  });

  // Les droits de chaque rôle, case par case
  FX.register('role-permissions', {
    setup: function (el) {
      var R = ['Admin', 'Membre', 'Invité'], P = JSON.parse(el.dataset.fxData || '[["Voir les projets","LLL"],["Modifier","L10"],["Inviter","L00"],["Facturation","L00"]]');
      el.innerHTML = '<table><tr><th></th>' + R.map(function (r) { return '<th>' + r + '</th>'; }).join('') + '</tr>' + P.map(function (p) { return '<tr><th>' + p[0] + '</th>' + p[1].split('').map(function (v, i) { return '<td><input type="checkbox" aria-label="' + p[0] + ' pour ' + R[i] + '"' + (v !== '0' ? ' checked' : '') + (v === 'L' ? ' disabled' : '') + '></td>'; }).join('') + '</tr>'; }).join('') + '</table><p aria-live="polite">Les droits verrouillés sont indispensables.</p>';
      var p = el.querySelector('p');
      el.querySelectorAll('input:not(:disabled)').forEach(function (c) { c.addEventListener('change', function () { p.textContent = (c.checked ? 'Ajouté : ' : 'Retiré : ') + c.getAttribute('aria-label'); c.closest('td').classList.remove('fx-go'); void c.offsetWidth; c.closest('td').classList.add('fx-go'); }); });
    }
  });

  // Déployer une fonction progressivement
  FX.register('feature-flags', {
    setup: function (el) {
      var F = (el.dataset.fxItems || 'nouveau-tableau-de-bord:1:25|export-pdf:1:100|recherche-ia:0:0').split('|').map(function (r) { var p = r.split(':'); return [p[0], p[1] === '1', +p[2]]; });
      el.innerHTML = '<ul>' + F.map(function (f) { return '<li><code>' + f[0] + '</code><button type="button" role="switch" aria-checked="' + f[1] + '" aria-label="Activer ' + f[0] + '"></button><input type="range" min="0" max="100" step="5" value="' + f[2] + '" aria-label="Part des utilisateurs pour ' + f[0] + '"><b></b></li>'; }).join('') + '</ul>';
      el.querySelectorAll('li').forEach(function (li) { var s = li.querySelector('[role=switch]'), r = li.querySelector('input'), b = li.querySelector('b'); var draw = function () { var on = s.getAttribute('aria-checked') === 'true'; r.disabled = !on; b.textContent = on ? r.value + ' %' : 'désactivé'; li.style.setProperty('--fx-q', on ? r.value / 100 : 0); }; s.addEventListener('click', function () { s.setAttribute('aria-checked', s.getAttribute('aria-checked') !== 'true'); draw(); }); r.addEventListener('input', draw); draw(); });
    }
  });

  // L'historique de facturation, avec les statuts
  FX.register('billing-history', {
    setup: function (el) {
      var F = (el.dataset.fxItems || 'Nov. 2026:59:payée|Oct. 2026:59:payée|Sept. 2026:59:échouée|Août 2026:29:payée').split('|').map(function (r) { return r.split(':'); });
      el.innerHTML = '<label><input type="checkbox"> À régler seulement</label><table><tbody></tbody></table><small>Factures fictives</small>';
      var tb = el.querySelector('tbody'), c = el.querySelector('input');
      var draw = function () { tb.innerHTML = F.filter(function (f) { return !c.checked || f[2] !== 'payée'; }).map(function (f, i) { return '<tr style="--fx-i:' + i + '"><td>' + f[0] + '</td><td>' + f[1] + ' €</td><td><span class="fx-bh-' + (f[2] === 'payée' ? 'ok' : 'ko') + '">' + f[2] + '</span></td><td>' + (f[2] === 'payée' ? '<a href="#">PDF</a>' : '<a href="#">Régler</a>') + '</td></tr>'; }).join(''); };
      c.addEventListener('change', draw);
      draw();
    }
  });

  // Résilier en deux étapes, sans piège
  FX.register('cancel-flow', {
    setup: function (el) {
      var M = { 'Trop cher': 'Passer à l\'offre Solo à 9 €/mois', 'Plus besoin pour l\'instant': 'Mettre en pause trois mois, gratuitement', 'Il manque une fonction': 'Nous dire laquelle', 'Autre raison': '' };
      el.innerHTML = '<p>Pourquoi partez-vous ? <small>(facultatif)</small></p><div class="fx-ccf" role="radiogroup" aria-label="Motif"></div><div class="fx-ccf-a" aria-live="polite"></div><button type="button" class="fx-ccf-go">Résilier mon abonnement</button><output role="status"></output>';
      var g = el.querySelector('.fx-ccf'), a = el.querySelector('.fx-ccf-a'), go = el.querySelector('.fx-ccf-go'), o = el.querySelector('output');
      Object.keys(M).forEach(function (k) { var b = U.make('button', '', g); b.type = 'button'; b.setAttribute('role', 'radio'); b.textContent = k; b.addEventListener('click', function () { g.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-checked', x === b); }); a.innerHTML = M[k] ? 'Une alternative : <button type="button">' + M[k] + '</button>' : ''; }); });
      go.addEventListener('click', function () { el.classList.add('fx-done'); o.textContent = 'Abonnement résilié. Vous gardez l\'accès jusqu\'à la fin de la période payée (démonstration).'; go.disabled = true; });
    }
  });

  // Un déploiement, étape par étape
  FX.register('deploy-pipeline', {
    setup: function (el) {
      var S = ['Construire', 'Tester', 'Vérifier', 'Déployer'];
      el.innerHTML = '<ol>' + S.map(function (s) { return '<li><i aria-hidden="true"></i><span>' + s + '</span><small></small></li>'; }).join('') + '</ol><button type="button">Lancer</button><p role="status"></p>';
      var L = el.querySelectorAll('li'), b = el.querySelector('button'), p = el.querySelector('p'), fail = false;
      b.addEventListener('click', function () {
        b.disabled = true; p.textContent = ''; L.forEach(function (l) { l.className = ''; l.querySelector('small').textContent = ''; });
        var k = 0; fail = !fail && Math.random() < .35;
        (function step() { var l = L[k], t = Math.round(U.rand(8, 40)); l.className = 'fx-run'; setTimeout(function () { var bad = fail && k === 1; l.className = bad ? 'fx-ko' : 'fx-ok'; l.querySelector('small').textContent = t + ' s'; if (bad) { p.textContent = 'Échec à l\'étape « ' + S[k] + ' » : 2 tests en erreur.'; b.disabled = false; b.textContent = 'Relancer'; return; } if (++k < S.length) step(); else { p.textContent = 'Version déployée.'; b.disabled = false; b.textContent = 'Relancer'; } }, U.reduced ? 80 : 650); })();
      });
    }
  });

  // L'aide-mémoire des raccourcis clavier, ouvert avec « ? »
  FX.register('shortcut-sheet', {
    setup: function (el) {
      var K = (el.dataset.fxItems || 'Ctrl+K:Rechercher|N:Nouvelle tâche|G puis P:Aller aux projets|Ctrl+Entrée:Envoyer|?:Afficher cette aide').split('|').map(function (r) { var i = r.indexOf(':', 1); return [r.slice(0, i), r.slice(i + 1)]; });
      el.innerHTML = '<button type="button" class="fx-sks-o" aria-expanded="false">Raccourcis <kbd>?</kbd></button><div class="fx-sks" role="dialog" aria-label="Raccourcis clavier" hidden><input type="search" aria-label="Filtrer les raccourcis" placeholder="Filtrer…"><ul></ul></div>';
      var o = el.querySelector('.fx-sks-o'), d = el.querySelector('.fx-sks'), i = d.querySelector('input'), ul = d.querySelector('ul');
      var draw = function () { var q = i.value.toLowerCase(); ul.innerHTML = K.filter(function (k) { return k[1].toLowerCase().indexOf(q) >= 0; }).map(function (k) { return '<li><span>' + k[1] + '</span><span>' + k[0].split(/(\+| puis )/).map(function (p) { return p === '+' ? '+' : p === ' puis ' ? ' puis ' : '<kbd>' + p + '</kbd>'; }).join('') + '</span></li>'; }).join(''); };
      var open = function (v) { d.hidden = !v; o.setAttribute('aria-expanded', v); if (v) { i.value = ''; draw(); i.focus(); } else o.focus(); };
      o.addEventListener('click', function () { open(d.hidden); });
      i.addEventListener('input', draw);
      d.addEventListener('keydown', function (e) { if (e.key === 'Escape') open(false); });
      document.addEventListener('keydown', function (e) { if (e.key === '?' && !/input|textarea|select/i.test(e.target.tagName) && el.getBoundingClientRect().top < innerHeight && el.getBoundingClientRect().bottom > 0) open(true); });
    }
  });

  // Ce que signifie vraiment « 99,9 % de disponibilité »
  FX.register('sla-calc', {
    setup: function (el) {
      var V = [99, 99.5, 99.9, 99.95, 99.99];
      el.innerHTML = '<div class="fx-slc" role="radiogroup" aria-label="Disponibilité">' + V.map(function (v) { return '<button type="button" role="radio">' + String(v).replace('.', ',') + ' %</button>'; }).join('') + '</div><dl aria-live="polite"></dl>';
      var dl = el.querySelector('dl');
      var fmt = function (m) { return m >= 60 ? Math.floor(m / 60) + ' h ' + Math.round(m % 60) + ' min' : m >= 1 ? Math.round(m) + ' min' : Math.round(m * 60) + ' s'; };
      el.querySelectorAll('[role=radio]').forEach(function (b, i) { b.addEventListener('click', function () { el.querySelectorAll('[role=radio]').forEach(function (x) { x.setAttribute('aria-checked', x === b); }); var d = (100 - V[i]) / 100; dl.innerHTML = '<div><dt>Par mois</dt><dd>' + fmt(d * 30 * 24 * 60) + '</dd></div><div><dt>Par an</dt><dd>' + fmt(d * 365 * 24 * 60) + '</dd></div>'; dl.classList.remove('fx-go'); void dl.offsetWidth; dl.classList.add('fx-go'); }); if (i === 2) b.click(); });
    }
  });

  // L'espace de stockage, réparti par type de fichier
  FX.register('storage-donut', {
    entrance: true,
    setup: function (el) {
      var D = (el.dataset.fxItems || 'Vidéos:1.9:#ff6a3d|Images:0.8:#2d6fd2|Documents:0.3:#2eaf63|Autres:0.1:#8a8f98').split('|').map(function (r) { var p = r.split(':'); return [p[0], +p[1], p[2]]; }), cap = U.num(el, 'fxCapacity', 5), used = D.reduce(function (a, d) { return a + d[1]; }, 0), acc = 0;
      el.innerHTML = '<div class="fx-sdn"><svg viewBox="0 0 42 42" aria-hidden="true"><circle r="15.9" cx="21" cy="21" class="fx-sdn-b"/>' + D.map(function (d, i) { var s = '<circle r="15.9" cx="21" cy="21" pathLength="100" stroke="' + d[2] + '" style="--fx-l:' + d[1] / cap * 100 + ';--fx-o:' + -acc + ';--fx-i:' + i + '" data-i="' + i + '"/>'; acc += d[1] / cap * 100; return s; }).join('') + '</svg><b>' + String(used.toFixed(1)).replace('.', ',') + ' Go<small>sur ' + cap + ' Go</small></b></div><ul>' + D.map(function (d, i) { return '<li data-i="' + i + '" tabindex="0"><i style="background:' + d[2] + '"></i>' + d[0] + ' <span>' + String(d[1]).replace('.', ',') + ' Go</span></li>'; }).join('') + '</ul>';
      var hl = function (i) { el.querySelectorAll('[data-i]').forEach(function (x) { x.classList.toggle('fx-dim', i !== null && x.dataset.i !== i); }); };
      el.querySelectorAll('li').forEach(function (li) { ['mouseenter', 'focus'].forEach(function (e) { li.addEventListener(e, function () { hl(li.dataset.i); }); }); ['mouseleave', 'blur'].forEach(function (e) { li.addEventListener(e, function () { hl(null); }); }); });
    }
  });

  // Le journal d'activité d'un espace
  FX.register('audit-log', {
    setup: function (el) {
      var A = (el.dataset.fxItems || '10:42:Lou:connexion:depuis Nantes|10:15:Noé:modification:Projet « Site »|09:58:Sami:suppression:Fichier brouillon.pdf|09:30:Lou:invitation:inès@exemple.fr').split('|').map(function (r) { var p = r.split(':'); return [p[0] + ':' + p[1], p[2], p[3], p.slice(4).join(':')]; }), T = ['toutes', 'connexion', 'modification', 'suppression', 'invitation'];
      el.innerHTML = '<select aria-label="Type d\'action">' + T.map(function (t) { return '<option>' + t + '</option>'; }).join('') + '</select><ol aria-live="polite"></ol><small>Journal fictif</small>';
      var s = el.querySelector('select'), ol = el.querySelector('ol');
      var draw = function () { ol.innerHTML = A.filter(function (a) { return s.value === 'toutes' || a[2] === s.value; }).map(function (a, i) { return '<li class="fx-al-' + a[2] + '" style="--fx-i:' + i + '"><time>' + a[0] + '</time><span><b>' + a[1] + '</b> · ' + a[2] + '<small>' + a[3] + '</small></span></li>'; }).join('') || '<li>Aucune action</li>'; };
      s.addEventListener('change', draw);
      draw();
    }
  });

  // Des filtres à facettes, avec le nombre de résultats en direct
  FX.register('facet-filters', {
    setup: function (el) {
      var D = [['Projet', 'Actif', 'Lou'], ['Projet', 'Archivé', 'Noé'], ['Tâche', 'Actif', 'Lou'], ['Tâche', 'Actif', 'Sami'], ['Document', 'Actif', 'Noé'], ['Document', 'Archivé', 'Lou'], ['Tâche', 'Archivé', 'Sami']], F = ['Type', 'État', 'Auteur'];
      el.innerHTML = F.map(function (f, j) { var V = D.map(function (d) { return d[j]; }).filter(function (v, i, a) { return a.indexOf(v) === i; }); return '<fieldset><legend>' + f + '</legend>' + V.map(function (v) { return '<label><input type="checkbox" data-j="' + j + '" value="' + v + '"> ' + v + ' <span></span></label>'; }).join('') + '</fieldset>'; }).join('') + '<p aria-live="polite"></p>';
      var I = el.querySelectorAll('input'), p = el.querySelector('p');
      var run = function () {
        var sel = F.map(function (f, j) { return [].filter.call(I, function (x) { return +x.dataset.j === j && x.checked; }).map(function (x) { return x.value; }); });
        var ok = function (d, skip) { return sel.every(function (s, j) { return j === skip || !s.length || s.indexOf(d[j]) >= 0; }); };
        I.forEach(function (x) { var j = +x.dataset.j, n = D.filter(function (d) { return ok(d, j) && d[j] === x.value; }).length; x.parentNode.querySelector('span').textContent = '(' + n + ')'; x.parentNode.classList.toggle('fx-zero', !n && !x.checked); });
        var n = D.filter(function (d) { return ok(d, -1); }).length;
        p.innerHTML = '<b>' + n + '</b> résultat' + (n > 1 ? 's' : ''); p.classList.remove('fx-go'); void p.offsetWidth; p.classList.add('fx-go');
      };
      I.forEach(function (x) { x.addEventListener('change', run); });
      run();
    }
  });
})(window.FX);
