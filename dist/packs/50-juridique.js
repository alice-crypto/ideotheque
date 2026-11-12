/* Pack 50 — Juridique */
(function (FX) {
  'use strict';
  var U = FX.util;

  // Les termes définis d'un contrat, expliqués sur place
  FX.register('defined-terms', {
    setup: function (el) {
      var D = JSON.parse(el.dataset.fxData || '{"Prestataire":"La société qui réalise le service décrit à l\'article 2.","Client":"La personne qui commande le service.","Livrables":"Les fichiers remis au Client à la fin de la mission."}'), p = el.querySelector('p') || el, o = U.make('div', 'fx-dft', el);
      o.setAttribute('role', 'note'); o.setAttribute('aria-live', 'polite');
      var h = p.innerHTML;
      Object.keys(D).forEach(function (k) { h = h.replace(new RegExp('\\b(' + k + ')\\b', 'g'), '<button type="button" class="fx-dft-t" data-k="' + k + '">$1</button>'); });
      p.innerHTML = h;
      p.querySelectorAll('.fx-dft-t').forEach(function (b) {
        b.addEventListener('click', function () { var on = !b.classList.contains('fx-on'); p.querySelectorAll('.fx-dft-t').forEach(function (x) { x.classList.toggle('fx-on', on && x.dataset.k === b.dataset.k); }); o.innerHTML = on ? '<b>« ' + b.dataset.k + ' »</b> désigne : ' + D[b.dataset.k] : ''; o.classList.remove('fx-go'); void o.offsetWidth; if (on) o.classList.add('fx-go'); });
      });
    }
  });

  // Parapher chaque page avant de signer
  FX.register('initial-pages', {
    setup: function (el) {
      var n = U.num(el, 'fxPages', 5), ini = el.dataset.fxInitials || 'C.O.';
      el.innerHTML = '<div class="fx-inp"></div><button type="button" class="fx-inp-s" disabled>Signer le document</button><p aria-live="polite"></p>';
      var box = el.querySelector('.fx-inp'), s = el.querySelector('.fx-inp-s'), p = el.querySelector('p');
      var upd = function () { var k = box.querySelectorAll('[aria-pressed="true"]').length; s.disabled = k < n; p.textContent = k < n ? k + ' page' + (k > 1 ? 's' : '') + ' paraphée' + (k > 1 ? 's' : '') + ' sur ' + n : 'Toutes les pages sont paraphées.'; };
      for (var i = 0; i < n; i++) (function (i) { var b = U.make('button', '', box); b.type = 'button'; b.setAttribute('aria-pressed', 'false'); b.setAttribute('aria-label', 'Parapher la page ' + (i + 1)); b.innerHTML = '<span>p. ' + (i + 1) + '</span><i>' + ini + '</i>'; b.addEventListener('click', function () { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); upd(); }); })(i);
      s.addEventListener('click', function () { el.classList.add('fx-signed'); s.textContent = 'Signé ✓'; s.disabled = true; p.textContent = 'Document signé (démonstration).'; });
      upd();
    }
  });

  // Calculer la date limite d'un délai
  FX.register('deadline-calc', {
    setup: function (el) {
      var today = new Date().toISOString().slice(0, 10);
      el.innerHTML = '<label>Point de départ <input type="date" value="' + today + '"></label><label>Délai <input type="number" min="1" max="365" value="' + U.num(el, 'fxDays', 14) + '"> jours</label><label><input type="checkbox"> Jours ouvrés seulement</label><div class="fx-ddc" aria-live="polite"></div><small>Calcul indicatif : jours fériés et règles particulières non pris en compte.</small>';
      var I = el.querySelectorAll('input'), out = el.querySelector('.fx-ddc');
      var run = function () {
        var d = new Date(I[0].value + 'T12:00'), n = +I[1].value, wk = I[2].checked;
        if (isNaN(d) || !n) { out.textContent = ''; return; }
        if (wk) { while (n > 0) { d.setDate(d.getDate() + 1); if (d.getDay() % 6) n--; } } else d.setDate(d.getDate() + n);
        out.innerHTML = 'Date limite : <b>' + d.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) + '</b>';
        out.classList.remove('fx-go'); void out.offsetWidth; out.classList.add('fx-go');
      };
      I.forEach(function (x) { x.addEventListener('input', run); x.addEventListener('change', run); });
      run();
    }
  });

  // Comparer deux versions d'une clause, mot à mot
  FX.register('clause-diff', {
    entrance: true,
    setup: function (el) {
      var A = (el.dataset.fxBefore || 'Le Client règle la facture sous trente jours à compter de sa réception.').split(' '), B = (el.dataset.fxAfter || 'Le Client règle chaque facture sous quarante-cinq jours à compter de son émission.').split(' '), n = A.length, m = B.length, L = [];
      for (var i = 0; i <= n; i++) { L.push(new Array(m + 1).fill(0)); }
      for (i = n - 1; i >= 0; i--) for (var j = m - 1; j >= 0; j--) L[i][j] = A[i] === B[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
      var out = [], k = 0; i = 0; j = 0;
      while (i < n || j < m) {
        if (i < n && j < m && A[i] === B[j]) { out.push(A[i]); i++; j++; }
        else if (j < m && (i >= n || L[i][j + 1] >= L[i + 1][j])) { out.push('<ins style="--fx-i:' + (k++) + '">' + B[j] + '</ins>'); j++; }
        else { out.push('<del style="--fx-i:' + (k++) + '">' + A[i] + '</del>'); i++; }
      }
      el.innerHTML = '<p>' + out.join(' ') + '</p><small>' + k + ' modification' + (k > 1 ? 's' : '') + ' · <del>retiré</del> · <ins>ajouté</ins></small>';
    }
  });

  // Le consentement, finalité par finalité, sans piège
  FX.register('consent-purposes', {
    setup: function (el) {
      var P = JSON.parse(el.dataset.fxData || '[["Nécessaire","Fonctionnement du site.",true],["Mesure d\'audience","Statistiques anonymes de visite.",false],["Personnalisation","Contenus adaptés à vos lectures.",false],["Publicité","Annonces ciblées par des partenaires.",false]]');
      el.innerHTML = '<ul>' + P.map(function (p, i) { return '<li><label><span><b>' + p[0] + '</b><small>' + p[1] + '</small></span><input type="checkbox" role="switch"' + (p[2] ? ' checked disabled' : '') + '></label></li>'; }).join('') + '</ul><div class="fx-cnp"><button type="button" data-a="0">Tout refuser</button><button type="button" data-a="1">Tout accepter</button></div><button type="button" class="fx-cnp-s">Enregistrer mes choix</button><output aria-live="polite"></output>';
      var I = el.querySelectorAll('input:not(:disabled)'), o = el.querySelector('output');
      var save = function () { var c = [].filter.call(I, function (x) { return x.checked; }).length; o.textContent = 'Choix enregistrés : ' + c + ' finalité' + (c > 1 ? 's' : '') + ' acceptée' + (c > 1 ? 's' : '') + ' sur ' + I.length + '.'; el.dispatchEvent(new CustomEvent('fx:consent', { bubbles: true, detail: [].map.call(I, function (x, i) { return [P[i + 1][0], x.checked]; }) })); };
      el.querySelectorAll('.fx-cnp button').forEach(function (b) { b.addEventListener('click', function () { I.forEach(function (x) { x.checked = b.dataset.a === '1'; }); save(); }); });
      el.querySelector('.fx-cnp-s').addEventListener('click', save);
    }
  });

  // L'essentiel de conditions générales, en points clés
  FX.register('legal-tldr', {
    entrance: true,
    setup: function (el) {
      var P = (el.dataset.fxItems || '✓:Vous pouvez résilier à tout moment, en un clic.:Art. 7|✓:Vos données ne sont pas revendues.:Art. 9|!:Le prix peut évoluer, avec un préavis d\'un mois.:Art. 5').split('|').map(function (r) { return r.split(':'); });
      el.innerHTML = '<b>Ce qu\'il faut retenir</b><ul>' + P.map(function (p, i) { return '<li class="' + (p[0] === '!' ? 'fx-warn' : '') + '" style="--fx-i:' + i + '"><i aria-hidden="true">' + p[0] + '</i><span>' + p[1] + '</span><a href="#">' + p[2] + '</a></li>'; }).join('') + '</ul><small>Résumé indicatif : seul le texte complet fait foi.</small>';
    }
  });

  // Les étapes d'une procédure, expliquées simplement
  FX.register('case-timeline', {
    setup: function (el) {
      var S = JSON.parse(el.dataset.fxData || '[["Saisine","Le tribunal a reçu la demande."],["Échanges","Chaque partie présente ses arguments par écrit."],["Audience","Les parties sont entendues."],["Délibéré","Le juge prend le temps de décider."],["Décision","Le jugement est rendu et notifié."]]'), k = U.num(el, 'fxStep', 2);
      el.innerHTML = '<ol>' + S.map(function (s, i) { return '<li class="' + (i < k ? 'fx-done' : i === k ? 'fx-now' : '') + '"' + (i === k ? ' aria-current="step"' : '') + '><button type="button" aria-expanded="' + (i === k) + '">' + s[0] + '</button><p' + (i === k ? '' : ' hidden') + '>' + s[1] + '</p></li>'; }).join('') + '</ol><small>Exemple simplifié, procédure fictive</small>';
      el.querySelectorAll('li button').forEach(function (b) { b.addEventListener('click', function () { var p = b.nextElementSibling, o = p.hidden; p.hidden = !o; b.setAttribute('aria-expanded', o); }); });
    }
  });

  // Forfait ou taux horaire : lequel revient le moins cher ?
  FX.register('fee-compare', {
    setup: function (el) {
      var F = U.num(el, 'fxFlat', 1200), H = U.num(el, 'fxHourly', 180), f = function (v) { return Math.round(v).toLocaleString('fr-FR') + ' €'; };
      el.innerHTML = '<label>Heures estimées <input type="range" min="1" max="15" value="6"> <b></b></label><div class="fx-fcp"><div><span>Forfait</span><i></i><strong></strong></div><div><span>Horaire</span><i></i><strong></strong></div></div><p aria-live="polite"></p><small>Tarifs fictifs, hors taxes</small>';
      var r = el.querySelector('input'), lb = el.querySelector('label b'), D = el.querySelectorAll('.fx-fcp > div'), p = el.querySelector('p');
      var run = function () { var h = +r.value, a = F, b = H * h, m = Math.max(a, b, 1); lb.textContent = h + ' h'; [a, b].forEach(function (v, i) { D[i].style.setProperty('--fx-q', v / m); D[i].querySelector('strong').textContent = f(v); D[i].classList.toggle('fx-best', v === Math.min(a, b)); }); p.textContent = a === b ? 'Les deux formules se valent.' : (a < b ? 'Le forfait' : 'Le taux horaire') + ' revient moins cher, de ' + f(Math.abs(a - b)) + '.'; };
      r.addEventListener('input', run);
      run();
    }
  });

  // Anonymiser un document d'un clic
  FX.register('anonymize-toggle', {
    setup: function (el) {
      var N = JSON.parse(el.dataset.fxData || '{"Camille Orsel":"[Partie A]","Noé Variel":"[Partie B]","rue des Mouettes":"[adresse]","Saint-Malo":"[ville]"}'), p = el.querySelector('p') || el, h = p.innerHTML, i = 0;
      Object.keys(N).forEach(function (k) { h = h.split(k).join('<span class="fx-anz" style="--fx-i:' + (i++) + '"><span>' + k + '</span><span>' + N[k] + '</span></span>'); });
      p.innerHTML = h;
      var b = document.createElement('button');
      b.type = 'button'; b.setAttribute('aria-pressed', 'false'); b.textContent = 'Anonymiser';
      el.insertBefore(b, el.firstChild);
      b.addEventListener('click', function () { var on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); b.textContent = on ? 'Afficher les noms' : 'Anonymiser'; el.classList.toggle('fx-anon', on); });
    }
  });

  // Un bordereau de pièces qui se renumérote tout seul
  FX.register('exhibit-list', {
    setup: function (el) {
      var P = (el.dataset.fxItems || 'Contrat signé|Facture du 3 mars|Courriel de relance|Mise en demeure|Accusé de réception').split('|');
      el.innerHTML = '<ol></ol><small aria-live="polite"></small>';
      var ol = el.querySelector('ol'), s = el.querySelector('small');
      var draw = function (moved) {
        ol.innerHTML = P.map(function (p, i) { return '<li' + (i === moved ? ' class="fx-mv"' : '') + '><b>Pièce n° ' + (i + 1) + '</b><span>' + p + '</span><button type="button" data-a="u" data-i="' + i + '" aria-label="Monter ' + p + '"' + (i ? '' : ' disabled') + '>↑</button><button type="button" data-a="d" data-i="' + i + '" aria-label="Descendre ' + p + '"' + (i < P.length - 1 ? '' : ' disabled') + '>↓</button><button type="button" data-a="x" data-i="' + i + '" aria-label="Retirer ' + p + '">✕</button></li>'; }).join('');
        s.textContent = P.length + ' pièces au bordereau';
      };
      ol.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        var i = +b.dataset.i, a = b.dataset.a, j = a === 'u' ? i - 1 : i + 1;
        if (a === 'x') { s.textContent = '« ' + P[i] + ' » retiré, pièces renumérotées'; P.splice(i, 1); draw(); return; }
        var t = P[i]; P[i] = P[j]; P[j] = t; draw(j);
        var nb = ol.children[j].querySelector('[data-a="' + a + '"]'); (nb && !nb.disabled ? nb : ol.children[j].querySelector('button:not(:disabled)')).focus();
      });
      draw();
    }
  });

  // Une balance qui penche selon les arguments retenus
  FX.register('argument-balance', {
    setup: function (el) {
      var A = JSON.parse(el.dataset.fxData || '[["Pour","Contrat signé",3],["Pour","Factures datées",2],["Contre","Retard de livraison",2],["Contre","Pas de relance écrite",1]]');
      el.innerHTML = '<svg viewBox="0 0 120 70" aria-hidden="true"><path d="M60 10v52M44 66h32" class="fx-agb-p"/><g class="fx-agb-b"><path d="M14 14h92"/><path d="M14 14l-10 22h20Z M106 14l-10 22h20Z" class="fx-agb-c"/></g><circle cx="60" cy="12" r="3"/></svg><ul>' + A.map(function (a, i) { return '<li><label><input type="checkbox" checked data-i="' + i + '"><span class="fx-agb-' + (a[0] === 'Pour' ? 'p' : 'c') + '">' + a[0] + '</span> ' + a[1] + ' <small>(' + a[2] + ')</small></label></li>'; }).join('') + '</ul><p aria-live="polite"></p>';
      var B = el.querySelector('.fx-agb-b'), p = el.querySelector('p');
      var run = function () { var s = 0; el.querySelectorAll('input').forEach(function (c) { if (c.checked) { var a = A[+c.dataset.i]; s += a[0] === 'Pour' ? a[2] : -a[2]; } }); B.style.transform = 'rotate(' + U.clamp(-s * 4, -16, 16) + 'deg)'; p.textContent = s > 0 ? 'La balance penche du côté « pour » (+' + s + ').' : s < 0 ? 'La balance penche du côté « contre » (' + s + ').' : 'Équilibre parfait.'; };
      el.querySelectorAll('input').forEach(function (c) { c.addEventListener('change', run); });
      run();
    }
  });

  // Exercer ses droits sur ses données personnelles
  FX.register('rights-request', {
    setup: function (el) {
      var R = { 'Accès': 'Obtenir une copie des données vous concernant.', 'Rectification': 'Corriger des données inexactes.', 'Effacement': 'Demander la suppression de vos données, sauf obligation de conservation.', 'Portabilité': 'Récupérer vos données dans un format réutilisable.', 'Opposition': 'Refuser certains traitements, comme la prospection.' };
      el.innerHTML = '<div class="fx-rgr" role="radiogroup" aria-label="Droit à exercer"></div><div class="fx-rgr-d" aria-live="polite"></div><small>Délai général d\'un mois, prolongeable de deux mois si la demande est complexe.</small>';
      var g = el.querySelector('.fx-rgr'), d = el.querySelector('.fx-rgr-d');
      Object.keys(R).forEach(function (k, i) {
        var b = U.make('button', '', g); b.type = 'button'; b.setAttribute('role', 'radio'); b.textContent = k;
        b.addEventListener('click', function () { g.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-checked', x === b); }); var r = new Date(); r.setMonth(r.getMonth() + 1); d.innerHTML = '<b>Droit ' + (/^[AEIOU]/.test(k) ? 'd\'' : 'de ') + k.toLowerCase() + '</b><p>' + R[k] + '</p><span>Réponse attendue avant le <b>' + r.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) + '</b></span>'; d.classList.remove('fx-go'); void d.offsetWidth; d.classList.add('fx-go'); });
        if (!i) b.click();
      });
    }
  });

  // Une FAQ qui se filtre et surligne les mots cherchés
  FX.register('faq-filter', {
    setup: function (el) {
      var Q = JSON.parse(el.dataset.fxData || '[["Puis-je résilier mon bail avant la fin ?","Oui, avec un préavis dont la durée dépend du type de logement."],["Combien de temps garder mes factures ?","Plusieurs années selon leur nature : vérifiez la durée applicable."],["Qu\'est-ce qu\'une mise en demeure ?","Un courrier qui demande formellement d\'exécuter une obligation."],["Faut-il un avocat pour un litige de voisinage ?","Pas toujours : une conciliation peut suffire."]]');
      el.innerHTML = '<input type="search" aria-label="Chercher dans la FAQ" placeholder="Chercher : bail, facture…"><div class="fx-fqf"></div><p aria-live="polite"></p>';
      var i = el.querySelector('input'), box = el.querySelector('.fx-fqf'), p = el.querySelector('p');
      var esc = function (s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); };
      var run = function () {
        var q = i.value.trim(), re = q.length > 1 ? new RegExp('(' + esc(q) + ')', 'gi') : null, n = 0;
        box.innerHTML = Q.filter(function (x) { return !re || re.test(x[0] + ' ' + x[1]) && (re.lastIndex = 0, true); }).map(function (x) { n++; var hl = function (s) { return re ? s.replace(re, '<mark>$1</mark>') : s; }; return '<details><summary>' + hl(x[0]) + '</summary><p>' + hl(x[1]) + '</p></details>'; }).join('');
        p.textContent = re ? n + ' résultat' + (n > 1 ? 's' : '') : Q.length + ' questions · réponses générales, fictives';
      };
      i.addEventListener('input', run);
      run();
    }
  });

  // Qui a signé, qui doit encore signer ?
  FX.register('signature-status', {
    setup: function (el) {
      var S = (el.dataset.fxItems || 'Camille Orsel:signé:12 mars|Noé Variel:en attente:|Lou Berthe:signé:13 mars').split('|').map(function (r) { return r.split(':'); });
      el.innerHTML = '<div class="fx-sgs"><i></i></div><ul></ul><p aria-live="polite"></p>';
      var ul = el.querySelector('ul'), p = el.querySelector('p');
      var draw = function () {
        var n = S.filter(function (s) { return s[1] === 'signé'; }).length;
        el.style.setProperty('--fx-q', n / S.length);
        ul.innerHTML = S.map(function (s, i) { return '<li class="fx-' + (s[1] === 'signé' ? 'ok' : 'wait') + '"><b>' + s[0] + '</b><span>' + (s[1] === 'signé' ? '✓ Signé le ' + s[2] : s[1] === 'relancé' ? '↻ Relancé' : '… En attente') + '</span>' + (s[1] !== 'signé' ? '<button type="button" data-i="' + i + '">Relancer</button>' : '') + '</li>'; }).join('');
        p.textContent = n === S.length ? 'Document signé par toutes les parties.' : n + ' signature' + (n > 1 ? 's' : '') + ' sur ' + S.length;
      };
      ul.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; S[+b.dataset.i][1] = 'relancé'; draw(); p.textContent = 'Relance envoyée (démonstration).'; });
      el._fxSign = function () { var w = S.filter(function (s) { return s[1] !== 'signé'; })[0]; if (w) { w[1] = 'signé'; w[2] = new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' }); } draw(); };
      draw();
    },
    trigger: function (el) { el._fxSign(); }
  });

  // Combien de temps chaque donnée est-elle conservée ?
  FX.register('retention-timeline', {
    entrance: true,
    setup: function (el) {
      var D = (el.dataset.fxItems || 'Données de compte:36:jusqu\'à 3 ans après la dernière connexion|Factures:120:10 ans|Statistiques de visite:13:13 mois|Messages au support:24:2 ans').split('|').map(function (r) { var p = r.split(':'); return [p[0], +p[1], p.slice(2).join(':')]; }), M = Math.max.apply(null, D.map(function (d) { return d[1]; }));
      el.innerHTML = '<ul>' + D.map(function (d, i) { return '<li style="--fx-q:' + d[1] / M + ';--fx-i:' + i + '"><span>' + d[0] + '</span><i></i><small>' + d[2] + '</small></li>'; }).join('') + '</ul><p>Durées fictives, à adapter à chaque traitement.</p>';
    }
  });

  // Les jours avant l'audience, avec les échéances intermédiaires
  FX.register('hearing-countdown', {
    entrance: true,
    setup: function (el) {
      var d = U.num(el, 'fxDays', 21), M = (el.dataset.fxItems || 'Dépôt des conclusions:15|Envoi des pièces:8|Rendez-vous de préparation:2').split('|').map(function (r) { var p = r.split(':'); return [p[0], +p[1]]; }), span = 30;
      el.innerHTML = '<p><b>' + d + '</b> jours avant l\'audience</p><div class="fx-hrc"><i class="fx-hrc-n"></i>' + M.map(function (m, i) { return '<span class="' + (m[1] > d ? 'fx-past' : '') + '" style="--fx-x:' + (1 - m[1] / span) + ';--fx-i:' + i + '" title="' + m[0] + ' : J-' + m[1] + '"></span>'; }).join('') + '<em>Audience</em></div><ul>' + M.map(function (m) { return '<li class="' + (m[1] > d ? 'fx-past' : m[1] >= d - 7 ? 'fx-soon' : '') + '"><b>J-' + m[1] + '</b> ' + m[0] + (m[1] <= d ? ' · dans ' + (d - m[1]) + ' j' : ' · passé') + '</li>'; }).join('') + '</ul>';
      el.style.setProperty('--fx-n', 1 - d / span);
    }
  });

  // Composer un contrat en ajoutant des clauses types
  FX.register('clause-builder', {
    setup: function (el) {
      var C = JSON.parse(el.dataset.fxData || '{"Objet":"Le présent contrat a pour objet la réalisation d\'un site web.","Prix":"Le prix est fixé à 3 000 € hors taxes.","Délais":"La livraison intervient dans un délai de six semaines.","Confidentialité":"Les parties gardent confidentielles les informations échangées.","Résiliation":"Chaque partie peut résilier avec un préavis de quinze jours."}'), on = ['Objet', 'Prix'];
      el.innerHTML = '<div class="fx-clb" role="group" aria-label="Clauses disponibles"></div><ol class="fx-clb-d" aria-live="polite"></ol><small>Clauses d\'exemple, non contractuelles</small>';
      var g = el.querySelector('.fx-clb'), d = el.querySelector('.fx-clb-d');
      var draw = function (nw) { d.innerHTML = Object.keys(C).filter(function (k) { return on.indexOf(k) >= 0; }).map(function (k, i) { return '<li' + (k === nw ? ' class="fx-new"' : '') + '><b>Article ' + (i + 1) + ' · ' + k + '</b><p>' + C[k] + '</p></li>'; }).join(''); g.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', on.indexOf(b.textContent) >= 0); }); };
      Object.keys(C).forEach(function (k) { var b = U.make('button', '', g); b.type = 'button'; b.textContent = k; b.addEventListener('click', function () { var i = on.indexOf(k); if (i >= 0) { on.splice(i, 1); draw(); } else { on.push(k); draw(k); } }); });
      draw();
    }
  });

  // Le plan d'un texte réglementaire, dépliable niveau par niveau
  FX.register('article-outline', {
    setup: function (el) {
      var T = JSON.parse(el.dataset.fxData || '[["Dispositions générales",[["Objet",[]],["Définitions",["Usager","Service"]]]],["Fonctionnement",[["Horaires",[]],["Accès",["Inscription","Badge"]]]],["Sanctions",[["Avertissement",[]],["Exclusion",[]]]]]');
      var h = '<ul class="fx-aro">';
      T.forEach(function (t, i) {
        h += '<li><button type="button" aria-expanded="' + !i + '">Titre ' + ['I', 'II', 'III', 'IV', 'V'][i] + ' · ' + t[0] + '</button><ul' + (i ? ' hidden' : '') + '>';
        t[1].forEach(function (a, j) { h += '<li><span>Art. ' + (i + 1) + '.' + (j + 1) + ' ' + a[0] + '</span>' + (a[1].length ? '<ol>' + a[1].map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol>' : '') + '</li>'; });
        h += '</ul></li>';
      });
      el.innerHTML = h + '</ul>';
      el.querySelectorAll('.fx-aro > li > button').forEach(function (b) { b.addEventListener('click', function () { var u = b.nextElementSibling, o = u.hidden; u.hidden = !o; b.setAttribute('aria-expanded', o); }); });
    }
  });

  // Quand se termine mon préavis ?
  FX.register('notice-period', {
    setup: function (el) {
      el.innerHTML = '<label>Notification le <input type="date" value="' + new Date().toISOString().slice(0, 10) + '"></label><div class="fx-ntp" role="radiogroup" aria-label="Durée du préavis"></div><div class="fx-ntp-r" aria-live="polite"></div><small>Calcul indicatif : vérifiez la règle exacte de votre contrat.</small>';
      var i = el.querySelector('input'), g = el.querySelector('.fx-ntp'), r = el.querySelector('.fx-ntp-r'), m = 1;
      var run = function () {
        var d = new Date(i.value + 'T12:00'); if (isNaN(d)) return;
        var day = d.getDate(), e = new Date(d); e.setDate(1); e.setMonth(e.getMonth() + m); e.setDate(Math.min(day, new Date(e.getFullYear(), e.getMonth() + 1, 0).getDate()));
        var n = Math.round((e - d) / 864e5);
        r.innerHTML = 'Fin du préavis : <b>' + e.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) + '</b><span>soit ' + n + ' jours</span>';
        r.classList.remove('fx-go'); void r.offsetWidth; r.classList.add('fx-go');
      };
      [1, 2, 3].forEach(function (k) { var b = U.make('button', '', g); b.type = 'button'; b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', k === 1); b.textContent = k + ' mois'; b.addEventListener('click', function () { m = k; g.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-checked', x === b); }); run(); }); });
      i.addEventListener('input', run);
      run();
    }
  });

  // Une étiquette de confidentialité, comme sur un emballage
  FX.register('privacy-label', {
    entrance: true,
    setup: function (el) {
      var R = JSON.parse(el.dataset.fxData || '[["Collectées","E-mail, commandes"],["Utilisées pour","Livraison, service client"],["Vendues","Jamais"],["Conservées","3 ans"]]');
      el.innerHTML = '<b class="fx-pvl-h">Vos données en bref</b>' + R.map(function (r, i) { return '<div style="--fx-i:' + i + '"><dt>' + r[0] + '</dt><dd>' + r[1] + '</dd></div>'; }).join('') + '<small>Étiquette fictive</small>';
      el.setAttribute('role', 'region'); el.setAttribute('aria-label', 'Vos données en bref');
    }
  });

  // Négocier, passer par un médiateur, ou aller en justice ?
  FX.register('dispute-options', {
    setup: function (el) {
      var O = JSON.parse(el.dataset.fxData || '[["Accord amiable",1,1,"Non, sauf accord signé"],["Médiation",2,2,"Non, sauf accord homologué"],["Procédure judiciaire",3,3,"Oui, la décision s\'impose"]]'), L = ['', 'faible', 'moyen', 'élevé'];
      el.innerHTML = '<div class="fx-dpo" role="tablist" aria-label="Voies de règlement"></div><dl class="fx-dpo-d" role="tabpanel" aria-live="polite"></dl><small>Ordres de grandeur indicatifs</small>';
      var g = el.querySelector('.fx-dpo'), d = el.querySelector('.fx-dpo-d');
      O.forEach(function (o, i) {
        var b = U.make('button', '', g); b.type = 'button'; b.setAttribute('role', 'tab'); b.textContent = o[0];
        b.addEventListener('click', function () { g.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-selected', x === b); }); d.innerHTML = '<dt>Durée</dt><dd><i style="--fx-q:' + o[1] / 3 + '"></i>' + L[o[1]] + '</dd><dt>Coût</dt><dd><i style="--fx-q:' + o[2] / 3 + '"></i>' + L[o[2]] + '</dd><dt>Contraignant</dt><dd>' + o[3] + '</dd>'; });
        if (!i) b.click();
      });
    }
  });

  // Quelle version d'un article s'appliquait à telle date ?
  FX.register('version-in-force', {
    setup: function (el) {
      var V = JSON.parse(el.dataset.fxData || '[[2015,"Le délai de réponse est de deux mois."],[2019,"Le délai de réponse est de un mois."],[2024,"Le délai de réponse est de un mois, prolongeable une fois."]]'), lo = V[0][0], hi = new Date().getFullYear();
      el.innerHTML = '<input type="range" min="' + lo + '" max="' + hi + '" value="' + hi + '" aria-label="Année de consultation"><div class="fx-vif-t">' + V.map(function (v) { return '<span style="--fx-x:' + (v[0] - lo) / (hi - lo) + '">' + v[0] + '</span>'; }).join('') + '</div><blockquote aria-live="polite"></blockquote><small>Texte fictif</small>';
      var r = el.querySelector('input'), q = el.querySelector('blockquote'), cur = -1;
      var run = function () { var y = +r.value, k = 0; V.forEach(function (v, i) { if (v[0] <= y) k = i; }); if (k !== cur) { cur = k; q.innerHTML = '<b>Version du ' + V[k][0] + (k === V.length - 1 ? ' (en vigueur)' : ' au ' + (V[k + 1][0] - 1)) + '</b><p>' + V[k][1] + '</p>'; q.classList.remove('fx-go'); void q.offsetWidth; q.classList.add('fx-go'); } };
      r.addEventListener('input', run);
      run();
    }
  });

  // Un filigrane « projet » sur un document non définitif
  FX.register('watermark-draft', {
    setup: function (el) {
      var c = el.innerHTML, S = ['Projet', 'Pour relecture', 'Validé'];
      el.innerHTML = '<div class="fx-wmd"><div class="fx-wmd-c">' + c + '</div><b aria-hidden="true"></b></div><div class="fx-wmd-s" role="radiogroup" aria-label="Statut du document"></div>';
      var w = el.querySelector('.fx-wmd b'), g = el.querySelector('.fx-wmd-s');
      S.forEach(function (s, i) { var b = U.make('button', '', g); b.type = 'button'; b.setAttribute('role', 'radio'); b.textContent = s; b.addEventListener('click', function () { g.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-checked', x === b); }); w.textContent = i < 2 ? s : ''; el.dataset.fxState = i; w.classList.remove('fx-go'); void w.offsetWidth; w.classList.add('fx-go'); }); if (!i) b.click(); });
    }
  });
})(window.FX);
