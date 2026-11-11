/* Pack 40 — Sport */
(function (FX) {
  'use strict';
  var U = FX.util;

  // Distance et temps : l'allure par kilomètre et la vitesse
  FX.register('pace-calculator', {
    setup: function (el) {
      el.innerHTML = '<div class="fx-pcx"><label>Distance (km)<input type="number" step=".1" min=".1" value="' + U.num(el, 'fxKm', 10) + '"></label><label>Temps (h:min:s)<input type="text" value="' + (el.dataset.fxTime || '0:52:30') + '"></label></div><output aria-live="polite"></output><div class="fx-pcx-r" aria-hidden="true"><i></i></div>';
      var I = el.querySelectorAll('input'), o = el.querySelector('output');
      var go = function () {
        var km = +I[0].value, p = I[1].value.split(':').map(Number), s = p.reduce(function (a, b) { return a * 60 + (b || 0); }, 0);
        if (!km || !s) { o.textContent = 'Saisie incomplète'; return; }
        var pace = s / km, sp = km / (s / 3600);
        el.style.setProperty('--fx-sp', Math.max(.25, pace / 300) + 's');
        o.innerHTML = '<b>' + Math.floor(pace / 60) + ':' + String(Math.round(pace % 60)).padStart(2, '0') + '</b> /km · ' + sp.toFixed(1).replace('.', ',') + ' km/h';
      };
      el.addEventListener('input', go);
      go();
    }
  });

  // Les zones cardiaques selon l'âge, et où se situe l'effort du moment
  FX.register('heart-zones', {
    setup: function (el) {
      var Z = [['Récupération', .5, '#8aa5c4'], ['Endurance', .6, '#4fb07a'], ['Tempo', .7, '#e8c232'], ['Seuil', .8, '#f28c28'], ['Maximum', .9, '#e1352c']];
      el.innerHTML = '<label>Âge <input data-k="a" type="number" min="12" max="90" value="' + U.num(el, 'fxAge', 35) + '"></label><label>Pouls <input data-k="b" type="range" min="60" max="200" value="' + U.num(el, 'fxBpm', 148) + '"></label><div class="fx-hz" aria-hidden="true"></div><output aria-live="polite"></output>';
      var box = el.querySelector('.fx-hz'), o = el.querySelector('output');
      Z.forEach(function (z) { U.make('i', '', box).style.background = z[2]; });
      var m = U.make('u', '', box);
      var go = function () {
        var a = +el.querySelector('[data-k=a]').value, b = +el.querySelector('[data-k=b]').value, max = 220 - a, q = b / max, k = -1;
        Z.forEach(function (z, i) { if (q >= z[1]) k = i; });
        m.style.left = U.clamp((q - .5) / .5, 0, 1) * 100 + '%';
        Array.prototype.forEach.call(box.querySelectorAll('i'), function (x, i) { x.classList.toggle('fx-on', i === k); });
        o.innerHTML = b + ' bpm, ' + Math.round(q * 100) + ' % de ' + max + ' : <b>' + (k < 0 ? 'Repos' : Z[k][0]) + '</b>';
      };
      el.addEventListener('input', go);
      go();
    }
  });

  // Un tableau de score dont les chiffres basculent
  FX.register('scoreboard-flip', {
    setup: function (el) {
      var T = (el.dataset.fxTeams || 'Domicile|Visiteurs').split('|'), S = [U.num(el, 'fxHome', 2), U.num(el, 'fxAway', 1)];
      el.innerHTML = '<div class="fx-sbf">' + T.map(function (t, i) { return '<div><small>' + t + '</small><b data-i="' + i + '"></b><span><button type="button" data-i="' + i + '" data-d="-1" aria-label="Retirer un point à ' + t + '">−</button><button type="button" data-i="' + i + '" data-d="1" aria-label="Ajouter un point à ' + t + '">+</button></span></div>'; }).join('') + '</div><output aria-live="polite"></output>';
      var o = el.querySelector('output');
      var show = function (k) {
        el.querySelectorAll('b').forEach(function (b, i) { b.textContent = S[i]; if (i === k) { b.classList.remove('fx-go'); void b.offsetWidth; b.classList.add('fx-go'); } });
        o.textContent = T[0] + ' ' + S[0] + ', ' + T[1] + ' ' + S[1];
      };
      el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; var i = +b.dataset.i; S[i] = Math.max(0, S[i] + +b.dataset.d); show(i); });
      show();
    }
  });

  // Un chronomètre à tours qui repère le meilleur
  FX.register('lap-timer', {
    setup: function (el) {
      el.innerHTML = '<b role="timer">0:00,0</b><div class="fx-lt2"><button type="button" class="s">Départ</button><button type="button" class="l" disabled>Tour</button></div><ol></ol>';
      var t = el.querySelector('b'), S = el.querySelector('.s'), L = el.querySelector('.l'), ol = el.querySelector('ol'), start = 0, acc = 0, run = false, last = 0, laps = [], iv;
      var now = function () { return acc + (run ? Date.now() - start : 0); };
      var f = function (ms) { var s = ms / 1000; return Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0') + ',' + Math.floor(ms / 100) % 10; };
      var draw = function () { t.textContent = f(now()); };
      S.addEventListener('click', function () {
        if (run) { acc = now(); run = false; clearInterval(iv); S.textContent = 'Reprendre'; L.textContent = 'Effacer'; }
        else { start = Date.now(); run = true; iv = setInterval(draw, 100); S.textContent = 'Pause'; L.textContent = 'Tour'; }
        L.disabled = false;
      });
      L.addEventListener('click', function () {
        if (!run) { acc = 0; last = 0; laps = []; ol.innerHTML = ''; draw(); L.disabled = true; S.textContent = 'Départ'; return; }
        var n = now(), d = n - last;
        last = n; laps.push(d);
        var best = Math.min.apply(null, laps), li = document.createElement('li');
        li.textContent = 'Tour ' + laps.length + ' · ' + f(d);
        ol.insertBefore(li, ol.firstChild);
        ol.querySelectorAll('li').forEach(function (x, i) { x.classList.toggle('fx-best', laps[laps.length - 1 - i] === best && laps.length > 1); });
      });
    }
  });

  // Une semaine d'entraînement : les séances faites remplissent la charge
  FX.register('week-load', {
    setup: function (el) {
      var S = (el.dataset.fxItems || 'Lun:Footing:40|Mar:Repos:0|Mer:Fractionné:60|Jeu:Renfo:30|Ven:Repos:0|Sam:Sortie longue:90|Dim:Vélo:45').split('|').map(function (r) { var p = r.split(':'); return [p[0], p[1], +p[2]]; }), tot = S.reduce(function (a, b) { return a + b[2]; }, 0), box = U.make('div', 'fx-wl2', el), o = U.make('output', '', el);
      o.setAttribute('aria-live', 'polite');
      S.forEach(function (s) {
        var b = U.make('button', s[2] ? '' : 'fx-rest', box);
        b.type = 'button'; b.setAttribute('aria-pressed', 'false');
        b.innerHTML = '<small>' + s[0] + '</small><b>' + (s[2] ? s[2] + '′' : '—') + '</b><span>' + s[1] + '</span>';
        b.style.setProperty('--fx-h', s[2] / 90);
        if (!s[2]) b.disabled = true;
        b.addEventListener('click', function () { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); go(); });
      });
      var go = function () {
        var d = 0;
        box.querySelectorAll('button').forEach(function (b, i) { if (b.getAttribute('aria-pressed') === 'true') d += S[i][2]; });
        el.style.setProperty('--fx-q', d / tot);
        o.textContent = d + ' min sur ' + tot + ' prévues';
      };
      go();
    }
  });

  // Compter ses répétitions, puis se reposer entre les séries
  FX.register('rep-counter', {
    setup: function (el) {
      var R = U.num(el, 'fxReps', 10), S = U.num(el, 'fxSets', 3), rest = U.num(el, 'fxRest', 60), n = 0, s = 1, end = 0, iv;
      el.innerHTML = '<button type="button" class="fx-rc2"><b>0</b><small>sur ' + R + '</small></button><p aria-live="polite"></p>';
      var b = el.querySelector('button'), c = b.querySelector('b'), p = el.querySelector('p');
      var say = function () { p.textContent = end > Date.now() ? 'Repos : ' + Math.ceil((end - Date.now()) / 1000) + ' s' : s > S ? 'Séance terminée' : 'Série ' + s + ' sur ' + S; el.style.setProperty('--fx-q', n / R); };
      b.addEventListener('click', function () {
        if (s > S || end > Date.now()) return;
        n++; c.textContent = n;
        b.classList.remove('fx-go'); void b.offsetWidth; b.classList.add('fx-go');
        if (n >= R) { n = 0; s++; if (s <= S) { end = Date.now() + rest * 1000; clearInterval(iv); iv = setInterval(function () { say(); if (end <= Date.now()) { clearInterval(iv); c.textContent = 0; say(); } }, 250); } }
        say();
      });
      say();
    }
  });

  // Les temps de chaque kilomètre, face à l'allure visée
  FX.register('race-splits', {
    entrance: true,
    setup: function (el) {
      var T = U.num(el, 'fxTarget', 315), D = (el.dataset.fxData || '312,309,318,321,314,306,325,310,303,298').split(',').map(Number), max = 30, sum = D.reduce(function (a, b) { return a + b; }, 0), f = function (s) { return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
      var h = '<div class="fx-rsp" aria-hidden="true"><em></em>';
      D.forEach(function (d, i) { var g = d - T; h += '<i class="' + (g <= 0 ? 'fx-ok' : 'fx-ko') + '" style="--fx-g:' + U.clamp(g / max, -1, 1) + ';--fx-i:' + i + '"></i>'; });
      el.innerHTML = h + '</div><p>Total ' + f(sum) + ' · ' + (sum <= T * D.length ? 'objectif tenu de ' + f(T * D.length - sum) : 'au-dessus de ' + f(sum - T * D.length)) + '</p>';
    }
  });

  // Un maillot à son nom et à son numéro
  FX.register('jersey-builder', {
    setup: function (el) {
      el.innerHTML = '<div class="fx-jb" aria-hidden="true"><b></b><strong></strong></div><label>Nom <input maxlength="10" value="' + (el.dataset.fxName || 'MARTIN') + '"></label><label>Numéro <input class="n" type="number" min="1" max="99" value="' + U.num(el, 'fxNumber', 10) + '"></label>';
      var I = el.querySelectorAll('input'), b = el.querySelector('.fx-jb b'), s = el.querySelector('.fx-jb strong');
      var go = function () {
        b.textContent = I[0].value.toUpperCase().replace(/[^A-ZÀ-Ü' -]/g, '').slice(0, 10) || ' ';
        s.textContent = U.clamp(+I[1].value || 0, 0, 99);
        s.classList.remove('fx-go'); void s.offsetWidth; s.classList.add('fx-go');
      };
      el.addEventListener('input', go);
      go();
    }
  });

  // Changer de schéma tactique : les joueurs glissent à leur place
  FX.register('formation-switch', {
    setup: function (el) {
      var F = { '4-4-2': [4, 4, 2], '4-3-3': [4, 3, 3], '3-5-2': [3, 5, 2], '5-3-2': [5, 3, 2] }, field = U.make('div', 'fx-fsw', el), f = U.make('div', 'fx-fsw-b', el), P = [];
      field.setAttribute('aria-hidden', 'true');
      for (var i = 0; i < 11; i++) P.push(U.make('i', i ? '' : 'fx-gk', field));
      var set = function (k) {
        var L = F[k], n = 1;
        P[0].style.left = '50%'; P[0].style.top = '90%';
        L.forEach(function (c, r) { for (var j = 0; j < c; j++) { P[n].style.left = (j + 1) / (c + 1) * 100 + '%'; P[n].style.top = 72 - r * 24 + '%'; n++; } });
        f.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', b.textContent === k); });
      };
      Object.keys(F).forEach(function (k) { var b = U.make('button', '', f); b.type = 'button'; b.textContent = k; b.addEventListener('click', function () { set(k); }); });
      set(el.dataset.fxFormation || '4-4-2');
    }
  });

  // Un match en ligne de temps, avec ses buts et ses cartons
  FX.register('match-timeline', {
    entrance: true,
    setup: function (el) {
      var E = (el.dataset.fxItems || '12:but:h:Martin|34:jaune:a:Silva|58:but:a:Diallo|77:but:h:Roux|88:rouge:a:Kane').split('|').map(function (r) { return r.split(':'); }), I = { but: '⚽', jaune: '▮', rouge: '▮' };
      var h = '<div class="fx-mt" aria-hidden="true"><em></em>';
      E.forEach(function (e, i) { h += '<i class="fx-' + e[1] + ' fx-' + e[2] + '" style="left:' + e[0] / 90 * 100 + '%;--fx-i:' + i + '"><span>' + I[e[1]] + '</span></i>'; });
      h += '</div><ol>' + E.map(function (e) { return '<li>' + e[0] + '′ ' + (e[1] === 'but' ? 'But' : 'Carton ' + e[1]) + ', ' + e[3] + '</li>'; }).join('') + '</ol>';
      el.innerHTML = h;
    }
  });

  // Un classement trié par points, avec la tendance de chaque équipe
  FX.register('standings-table', {
    setup: function (el) {
      var R = (el.dataset.fxItems || 'Rives:24:+11:2|Vallons:24:+8:1|Monts:21:+4:4|Plaines:19:-1:3|Côtes:16:-6:5').split('|').map(function (r) { var p = r.split(':'); return { n: p[0], p: +p[1], d: +p[2], prev: +p[3] }; });
      R.sort(function (a, b) { return b.p - a.p || b.d - a.d; });
      var h = '<table><thead><tr><th>#</th><th>Équipe</th><th>Pts</th><th>Diff.</th></tr></thead><tbody>';
      R.forEach(function (r, i) {
        var m = r.prev - (i + 1), t = m > 0 ? '<i class="fx-up" aria-label="monte">▲</i>' : m < 0 ? '<i class="fx-dn" aria-label="descend">▼</i>' : '<i aria-label="stable">–</i>';
        h += '<tr style="--fx-i:' + i + '"><td>' + (i + 1) + '</td><td>' + t + ' ' + r.n + '</td><td><b>' + r.p + '</b></td><td>' + (r.d > 0 ? '+' : '') + r.d + '</td></tr>';
      });
      el.innerHTML = h + '</tbody></table><small>Classement fictif</small>';
    }
  });

  // Convertir une cotation d'escalade d'un système à l'autre
  FX.register('grade-convert', {
    setup: function (el) {
      var G = [['4', '5.6', 'VD'], ['5a', '5.7', 'S'], ['5b', '5.8', 'HS'], ['5c', '5.9', 'VS'], ['6a', '5.10a', 'HVS'], ['6b', '5.10c', 'E1'], ['6c', '5.11a', 'E2'], ['7a', '5.11d', 'E4'], ['7b', '5.12b', 'E5'], ['8a', '5.13b', 'E7']];
      el.innerHTML = '<div class="fx-gc3" aria-hidden="true"></div><label>Cotation française <input type="range" min="0" max="' + (G.length - 1) + '"></label><dl><div><dt>France</dt><dd data-a></dd></div><div><dt>États-Unis</dt><dd data-b></dd></div><div><dt>Royaume-Uni</dt><dd data-c></dd></div></dl><small>Équivalences approximatives.</small>';
      var r = el.querySelector('input'), w = el.querySelector('.fx-gc3');
      G.forEach(function () { U.make('i', '', w); });
      r.value = U.num(el, 'fxIndex', 4);
      var go = function () {
        var g = G[+r.value];
        el.querySelector('[data-a]').textContent = g[0]; el.querySelector('[data-b]').textContent = g[1]; el.querySelector('[data-c]').textContent = g[2];
        Array.prototype.forEach.call(w.children, function (x, i) { x.classList.toggle('fx-on', i <= +r.value); });
        r.setAttribute('aria-valuetext', g[0]);
      };
      r.addEventListener('input', go);
      go();
    }
  });

  // Les pistes du jour : ouvertes ou fermées, par couleur
  FX.register('piste-status', {
    setup: function (el) {
      var P = (el.dataset.fxItems || 'Les Écureuils:v:1|La Combe:b:1|Le Chamois:r:1|Le Couloir:n:0|Les Mélèzes:b:1|Grand Pic:r:0').split('|').map(function (r) { return r.split(':'); }), N = { v: 'verte', b: 'bleue', r: 'rouge', n: 'noire' }, ul = U.make('ul', '', el), open = 0;
      P.forEach(function (p, i) {
        var li = U.make('li', 'fx-' + p[1] + (p[2] === '1' ? '' : ' fx-closed'), ul);
        li.style.setProperty('--fx-i', i);
        li.innerHTML = '<i aria-hidden="true"></i><span>' + p[0] + '</span><small>' + N[p[1]] + ', ' + (p[2] === '1' ? 'ouverte' : 'fermée') + '</small>';
        if (p[2] === '1') open++;
      });
      U.make('p', '', el).textContent = open + ' pistes ouvertes sur ' + P.length + ' (exemple)';
    }
  });

  // Un compteur de tennis : 15, 30, 40, égalité, avantage
  FX.register('tennis-score', {
    setup: function (el) {
      var N = (el.dataset.fxPlayers || 'Joueur A|Joueur B').split('|'), p = [0, 0], g = [0, 0], L = ['0', '15', '30', '40'];
      el.innerHTML = '<div class="fx-ts3">' + N.map(function (n, i) { return '<div><span>' + n + '</span><em data-g="' + i + '">0</em><b data-p="' + i + '">0</b><button type="button" data-i="' + i + '">Point</button></div>'; }).join('') + '</div><output aria-live="polite"></output>';
      var o = el.querySelector('output');
      var label = function (i) { var a = p[i], b = p[1 - i]; if (a >= 3 && b >= 3) return a === b ? '40' : a > b ? 'Av.' : '40'; return L[Math.min(a, 3)]; };
      var show = function (msg) {
        [0, 1].forEach(function (i) { el.querySelector('[data-p="' + i + '"]').textContent = label(i); el.querySelector('[data-g="' + i + '"]').textContent = g[i]; });
        o.textContent = msg || (p[0] >= 3 && p[0] === p[1] ? 'Égalité' : p[0] >= 3 && p[1] >= 3 ? 'Avantage ' + N[p[0] > p[1] ? 0 : 1] : label(0) + ' – ' + label(1));
      };
      el.addEventListener('click', function (e) {
        var b = e.target.closest('button');
        if (!b) return;
        var i = +b.dataset.i;
        p[i]++;
        if (p[i] >= 4 && p[i] - p[1 - i] >= 2) { g[i]++; p = [0, 0]; show('Jeu ' + N[i]); return; }
        show();
      });
      show();
    }
  });

  // Un échauffement guidé, exercice après exercice
  FX.register('warmup-sequence', {
    setup: function (el) {
      var E = (el.dataset.fxItems || 'Rotation des épaules:20|Montées de genoux:30|Fentes:30|Talons-fesses:20').split('|').map(function (r) { var p = r.split(':'); return [p[0], +p[1]]; }), k = -1, end = 0, iv;
      el.innerHTML = '<p aria-live="polite">Prêt ?</p><div class="fx-wu" aria-hidden="true"><i></i></div><b role="timer"></b><button type="button">Commencer</button>';
      var p = el.querySelector('p'), t = el.querySelector('b'), bar = el.querySelector('i'), btn = el.querySelector('button');
      var next = function () {
        k++;
        if (k >= E.length) { clearInterval(iv); p.textContent = 'Échauffement terminé'; t.textContent = ''; btn.disabled = false; btn.textContent = 'Recommencer'; k = -1; return; }
        end = Date.now() + E[k][1] * 1000 * U.num(el, 'fxScale', 1);
        p.innerHTML = '<b>' + E[k][0] + '</b> · ' + (k + 1) + '/' + E.length;
      };
      var tick = function () {
        var l = end - Date.now();
        if (l <= 0) return next();
        t.textContent = Math.ceil(l / 1000) + ' s';
        bar.style.width = (1 - l / (E[k][1] * 1000 * U.num(el, 'fxScale', 1))) * 100 + '%';
      };
      btn.addEventListener('click', function () { btn.disabled = true; k = -1; next(); clearInterval(iv); iv = setInterval(tick, 200); });
    }
  });

  // Estimer sa charge maximale, et les charges d'entraînement qui en découlent
  FX.register('one-rep-max', {
    setup: function (el) {
      el.innerHTML = '<label>Charge (kg) <input type="number" min="5" step="2.5" value="' + U.num(el, 'fxKg', 80) + '"></label><label>Répétitions <input type="number" min="1" max="15" value="' + U.num(el, 'fxReps', 6) + '"></label><output aria-live="polite"></output><ul></ul>';
      var I = el.querySelectorAll('input'), o = el.querySelector('output'), ul = el.querySelector('ul');
      var go = function () {
        var w = +I[0].value, r = U.clamp(+I[1].value, 1, 15), m = w * (1 + r / 30);
        o.innerHTML = 'Charge max estimée <b>' + Math.round(m) + ' kg</b>';
        ul.innerHTML = [[90, 'Force'], [75, 'Volume'], [60, 'Endurance']].map(function (x) { return '<li style="--fx-q:' + x[0] / 100 + '"><span>' + x[1] + ' (' + x[0] + ' %)</span><i></i><b>' + Math.round(m * x[0] / 100 / 2.5) * 2.5 + ' kg</b></li>'; }).join('');
      };
      el.addEventListener('input', go);
      go();
    }
  });

  // Une balle qui rebondit en attendant
  FX.register('ball-bounce', {
    setup: function (el) {
      el.setAttribute('role', 'status');
      el.setAttribute('aria-label', el.dataset.fxLabel || 'Chargement');
      el.innerHTML = '<i class="fx-bb2-b" aria-hidden="true"></i><i class="fx-bb2-s" aria-hidden="true"></i>';
    }
  });

  // Une course de natation, couloir par couloir
  FX.register('swim-lanes', {
    setup: function (el) {
      var n = U.num(el, 'fxLanes', 5), box = U.make('div', 'fx-sl3', el), o = U.make('p', '', el), S = [];
      box.setAttribute('aria-hidden', 'true');
      for (var i = 0; i < n; i++) { var l = U.make('div', '', box), s = U.make('i', '', l); S.push({ e: s, v: U.rand(.12, .18), x: 0 }); }
      el._fxS = S; el._fxO = o; el._fxDone = false;
      el._fxReset = function () { S.forEach(function (s) { s.x = 0; s.v = U.rand(.12, .18); }); el._fxDone = false; o.textContent = ''; };
    },
    tick: function (el, dt) {
      if (U.reduced || el._fxDone) return;
      el._fxS.forEach(function (s, i) { s.x = Math.min(1, s.x + s.v * dt); s.e.style.left = s.x * 92 + '%'; if (s.x >= 1 && !el._fxDone) { el._fxDone = true; el._fxO.textContent = 'Couloir ' + (i + 1) + ' arrive en premier'; setTimeout(el._fxReset, 2500); } });
    },
    trigger: function (el) { el._fxReset(); }
  });

  // Un tir au but : choisir son côté, et espérer que le gardien se trompe
  FX.register('goal-shot', {
    setup: function (el) {
      var g = 0, t = 0;
      el.innerHTML = '<div class="fx-gs3" aria-hidden="true"><i class="k"></i><i class="b"></i></div><div class="fx-gs3-b"><button type="button" data-s="0">Gauche</button><button type="button" data-s="1">Centre</button><button type="button" data-s="2">Droite</button></div><output aria-live="polite">Tirez !</output>';
      var box = el.querySelector('.fx-gs3'), o = el.querySelector('output');
      el.addEventListener('click', function (e) {
        var b = e.target.closest('button');
        if (!b) return;
        var s = +b.dataset.s, k = Math.floor(Math.random() * 3), goal = s !== k;
        t++; if (goal) g++;
        box.style.setProperty('--fx-s', s); box.style.setProperty('--fx-k', k);
        box.classList.remove('fx-go'); void box.offsetWidth; box.classList.add('fx-go');
        setTimeout(function () { o.textContent = (goal ? 'But !' : 'Arrêté !') + ' ' + g + ' sur ' + t; }, U.reduced ? 0 : 450);
      });
    }
  });

  // La ola qui fait le tour des tribunes
  FX.register('stadium-wave', {
    setup: function (el) {
      var C = U.num(el, 'fxCols', 26), R = 4, box = U.make('div', 'fx-sw3', el), col = (el.dataset.fxItems || '#e1352c|#f2f2f2|#2d6fd2').split('|');
      box.setAttribute('aria-hidden', 'true');
      box.style.setProperty('--fx-c', C);
      for (var y = 0; y < R; y++) for (var x = 0; x < C; x++) {
        var p = U.make('i', '', box);
        p.style.setProperty('--fx-d', (x * .06 + y * .02).toFixed(2) + 's');
        p.style.background = col[(x * 7 + y * 3) % col.length];
      }
    }
  });

  // Un podium qui monte et reçoit ses médailles
  FX.register('medal-podium', {
    entrance: true,
    setup: function (el) {
      var N = (el.dataset.fxItems || 'Alex|Sam|Noa').split('|'), O = [1, 0, 2], H = [70, 100, 52], C = ['#d4af37', '#c0c4ca', '#c98b45'];
      el.innerHTML = '<ol class="fx-mp2">' + O.map(function (k, i) { return '<li style="--fx-h:' + H[i] + 'px;--fx-i:' + [1, 2, 0][i] + ';--fx-m:' + C[k] + '"><span>' + N[k] + '</span><i aria-hidden="true"></i><b>' + (k + 1) + '</b></li>'; }).join('') + '</ol>';
      el.setAttribute('aria-label', 'Podium : 1er ' + N[0] + ', 2e ' + N[1] + ', 3e ' + N[2]);
    }
  });

  // Une activité, une durée, et une estimation des calories dépensées
  FX.register('activity-calories', {
    setup: function (el) {
      var A = { Marche: 3.5, Vélo: 7, Course: 9.8, Natation: 8, Yoga: 2.5 };
      el.innerHTML = '<select aria-label="Activité">' + Object.keys(A).map(function (k) { return '<option>' + k + '</option>'; }).join('') + '</select><label>Durée <b data-d></b><input data-k="d" type="range" min="10" max="120" step="5" value="45"></label><label>Poids <b data-w></b><input data-k="w" type="range" min="40" max="120" value="68"></label><output aria-live="polite"></output>';
      var s = el.querySelector('select'), o = el.querySelector('output');
      s.selectedIndex = 2;
      var go = function () {
        var d = +el.querySelector('[data-k=d]').value, w = +el.querySelector('[data-k=w]').value, k = A[s.value] * w * d / 60;
        el.querySelector('[data-d]').textContent = d + ' min'; el.querySelector('[data-w]').textContent = w + ' kg';
        o.innerHTML = 'Environ <b>' + Math.round(k / 10) * 10 + ' kcal</b> (estimation)';
      };
      el.addEventListener('input', go);
      go();
    }
  });

  // Un score de récupération : sommeil, fatigue, courbatures
  FX.register('recovery-score', {
    setup: function (el) {
      var F = [['Sommeil (h)', 's', 4, 10, 7.5, .5], ['Fatigue', 'f', 0, 10, 4, 1], ['Courbatures', 'c', 0, 10, 3, 1]];
      el.innerHTML = '<div class="fx-rcs" aria-hidden="true"><b></b></div>' + F.map(function (f) { return '<label>' + f[0] + ' <em data-o="' + f[1] + '"></em><input data-k="' + f[1] + '" type="range" min="' + f[2] + '" max="' + f[3] + '" step="' + f[5] + '" value="' + f[4] + '"></label>'; }).join('') + '<output aria-live="polite"></output>';
      var o = el.querySelector('output'), b = el.querySelector('.fx-rcs b');
      var go = function () {
        var g = function (k) { return +el.querySelector('[data-k=' + k + ']').value; }, s = U.clamp((g('s') - 4) / 4.5, 0, 1) * 50 + (10 - g('f')) * 2.5 + (10 - g('c')) * 2.5, sc = Math.round(U.clamp(s, 0, 100));
        F.forEach(function (f) { el.querySelector('[data-o=' + f[1] + ']').textContent = g(f[1]); });
        el.style.setProperty('--fx-q', sc / 100);
        el.style.setProperty('--fx-h', sc * 1.2);
        b.textContent = sc;
        o.textContent = sc > 70 ? 'Prêt pour une séance intense' : sc > 45 ? 'Séance modérée conseillée' : 'Journée calme ou repos';
      };
      el.addEventListener('input', go);
      go();
    }
  });

  // Un tableau de tournoi : on choisit les vainqueurs, ils avancent
  FX.register('tournament-bracket', {
    setup: function (el) {
      var P = (el.dataset.fxItems || 'Aigles|Loups|Ours|Lynx').split('|'), R = [P.slice(), [null, null], [null]];
      var box = U.make('div', 'fx-tb3', el), o = U.make('output', '', el);
      o.setAttribute('aria-live', 'polite');
      var draw = function () {
        box.innerHTML = '';
        R.forEach(function (r, ri) {
          var c = U.make('div', '', box);
          r.forEach(function (t, k) {
            var b = U.make('button', t ? '' : 'fx-tbd', c);
            b.type = 'button'; b.textContent = t || '…'; b.disabled = !t || ri === R.length - 1;
            b.addEventListener('click', function () {
              var nx = R[ri + 1], slot = Math.floor(k / 2);
              nx[slot] = t;
              for (var z = ri + 2; z < R.length; z++) R[z] = R[z].map(function () { return null; });
              draw();
              if (ri + 1 === R.length - 1) o.innerHTML = 'Vainqueur : <b>' + t + '</b>';
            });
          });
        });
      };
      draw();
    }
  });

  // Un défi de gainage : maintenir le bouton aussi longtemps qu'on tient
  FX.register('plank-timer', {
    setup: function (el) {
      var best = 0, start = 0, iv;
      el.innerHTML = '<button type="button" class="fx-pk2"><b>0,0 s</b><small>Maintenir</small></button><p aria-live="polite">Record : —</p>';
      var b = el.querySelector('button'), t = b.querySelector('b'), p = el.querySelector('p');
      var f = function (ms) { return (ms / 1000).toFixed(1).replace('.', ',') + ' s'; };
      var down = function () { start = Date.now(); el.classList.add('fx-hold'); clearInterval(iv); iv = setInterval(function () { var d = Date.now() - start; t.textContent = f(d); el.style.setProperty('--fx-q', Math.min(1, d / 60000)); }, 100); };
      var up = function () { if (!start) return; clearInterval(iv); var d = Date.now() - start; start = 0; el.classList.remove('fx-hold'); if (d > best) { best = d; p.textContent = 'Nouveau record : ' + f(d); } else p.textContent = 'Record : ' + f(best); };
      b.addEventListener('pointerdown', down); b.addEventListener('pointerup', up); b.addEventListener('pointerleave', up);
      b.addEventListener('keydown', function (e) { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); down(); } });
      b.addEventListener('keyup', up);
    }
  });
})(window.FX);
