/* Pack 46 — Éducation */
(function (FX) {
  'use strict';
  var U = FX.util;

  // Un quiz qui explique chaque réponse
  FX.register('quiz-feedback', {
    setup: function (el) {
      var Q = JSON.parse(el.dataset.fxData || '[["Quel est l\'état de l\'eau à 120 °C, à pression normale ?",["Solide","Liquide","Gazeux"],2,"L\'eau bout à 100 °C au niveau de la mer : au-delà, elle est vapeur."],["Combien de côtés a un hexagone ?",["5","6","8"],1,"Hexa vient du grec « six »."]]'), k = 0, sc = 0;
      var show = function () {
        var q = Q[k];
        el.innerHTML = '<small>Question ' + (k + 1) + ' / ' + Q.length + ' · score ' + sc + '</small><p>' + q[0] + '</p><div class="fx-qzf">' + q[1].map(function (a, i) { return '<button type="button" data-i="' + i + '">' + a + '</button>'; }).join('') + '</div><output aria-live="polite"></output>';
        var o = el.querySelector('output');
        el.querySelectorAll('.fx-qzf button').forEach(function (b) {
          b.addEventListener('click', function () {
            var ok = +b.dataset.i === q[2];
            if (ok) sc++;
            el.querySelectorAll('.fx-qzf button').forEach(function (x) { x.disabled = true; if (+x.dataset.i === q[2]) x.classList.add('fx-good'); });
            if (!ok) b.classList.add('fx-bad');
            o.innerHTML = '<b>' + (ok ? 'Bonne réponse.' : 'Pas tout à fait.') + '</b> ' + q[3] + ' <button type="button" class="fx-qzf-n">' + (k < Q.length - 1 ? 'Suivante' : 'Recommencer') + '</button>';
            o.querySelector('.fx-qzf-n').addEventListener('click', function () { k = (k + 1) % Q.length; if (!k) sc = 0; show(); el.querySelector('.fx-qzf button').focus(); });
          });
        });
      };
      show();
    }
  });

  // Des cartes de révision : on retourne, on trie
  FX.register('flashcard-flip', {
    setup: function (el) {
      var C = (el.dataset.fxItems || 'Capitale du Portugal ?:Lisbonne|7 × 8 ?:56|Symbole chimique du fer ?:Fe|« Merci » en espagnol ?:Gracias').split('|').map(function (r) { var p = r.split(':'); return [p[0], p.slice(1).join(':')]; }), k = 0, ok = 0, ko = 0;
      el.innerHTML = '<button type="button" class="fx-fcf" aria-live="polite"><span class="fx-fcf-a"></span><span class="fx-fcf-b"></span></button><div class="fx-fcf-r"><button type="button">À revoir</button><button type="button">Je savais</button></div><small></small>';
      var c = el.querySelector('.fx-fcf'), A = c.children, R = el.querySelectorAll('.fx-fcf-r button'), s = el.querySelector('small');
      var show = function () { c.classList.remove('fx-turn'); A[0].textContent = C[k][0]; A[1].textContent = C[k][1]; c.setAttribute('aria-label', 'Question : ' + C[k][0] + '. Toucher pour voir la réponse'); s.textContent = 'Carte ' + (k + 1) + ' / ' + C.length + ' · sues : ' + ok + ' · à revoir : ' + ko; };
      c.addEventListener('click', function () { c.classList.toggle('fx-turn'); c.setAttribute('aria-label', c.classList.contains('fx-turn') ? 'Réponse : ' + C[k][1] : 'Question : ' + C[k][0]); });
      R.forEach(function (b, i) { b.addEventListener('click', function () { if (i) ok++; else ko++; k = (k + 1) % C.length; if (!k) { ok = 0; ko = 0; } c.classList.add('fx-next'); setTimeout(function () { c.classList.remove('fx-next'); show(); }, U.reduced ? 0 : 250); }); });
      show();
    }
  });

  // Un arbre de compétences à débloquer
  FX.register('skill-tree', {
    setup: function (el) {
      var N = [['Lettres', 50, 10, []], ['Syllabes', 22, 45, [0]], ['Mots', 78, 45, [0]], ['Phrases', 50, 80, [1, 2]]], done = {}, o;
      U.ensurePositioned(el);
      var svg = '<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">';
      N.forEach(function (n, i) { n[3].forEach(function (p) { svg += '<line x1="' + N[p][1] + '" y1="' + N[p][2] + '" x2="' + n[1] + '" y2="' + n[2] + '" data-to="' + i + '"/>'; }); });
      el.innerHTML = svg + '</svg>';
      o = U.make('output', '', el); o.setAttribute('aria-live', 'polite');
      var upd = function () {
        el.querySelectorAll('.fx-skt').forEach(function (b, i) {
          var can = N[i][3].every(function (p) { return done[p]; });
          b.disabled = !can && !done[i];
          b.setAttribute('aria-pressed', !!done[i]);
        });
        el.querySelectorAll('line').forEach(function (l) { l.classList.toggle('fx-on', !!done[+l.dataset.to]); });
      };
      N.forEach(function (n, i) {
        var b = U.make('button', 'fx-skt', el);
        b.type = 'button'; b.textContent = n[0]; b.style.left = n[1] + '%'; b.style.top = n[2] + '%';
        b.addEventListener('click', function () { done[i] = !done[i]; if (!done[i]) N.forEach(function (m, j) { if (m[3].indexOf(i) >= 0) done[j] = false; }); upd(); o.textContent = done[i] ? n[0] + ' acquis' : n[0] + ' à retravailler'; });
      });
      upd();
    }
  });

  // Une note sur 20, placée sur son échelle avec sa mention
  FX.register('grade-scale', {
    entrance: true,
    setup: function (el) {
      var n = U.num(el, 'fxGrade', 14.5), m = n >= 16 ? 'Très bien' : n >= 14 ? 'Bien' : n >= 12 ? 'Assez bien' : n >= 10 ? 'Admis, sans mention' : 'Non admis';
      el.style.setProperty('--fx-g', n / 20);
      el.innerHTML = '<p><b>0</b>,0<small> / 20</small></p><div class="fx-gds"><i></i><span style="left:50%">10</span><span style="left:60%">12</span><span style="left:70%">14</span><span style="left:80%">16</span></div><strong>' + m + '</strong><small>Note fictive</small>';
      el._fxN = n;
    },
    enter: function (el) {
      var b = el.querySelector('p b'), n = el._fxN;
      U.tween(el, 1100, function (p) { var v = n * U.easeOut(p); b.parentNode.firstChild.textContent = Math.floor(v); b.nextSibling.textContent = ',' + Math.round((v % 1) * 10) % 10; });
    }
  });

  // Un emploi du temps qui montre le cours en cours
  FX.register('timetable-week', {
    setup: function (el) {
      var D = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven'], H = ['8 h', '10 h', '13 h', '15 h'], C = JSON.parse(el.dataset.fxData || '[["Maths","Français","Histoire","Sport"],["Anglais","Sciences","Maths","Arts"],["Français","Musique","",""],["Histoire","Maths","Anglais","Sciences"],["Sciences","Français","Sport","Maths"]]'), now = new Date(), d = (now.getDay() + 6) % 7, hh = now.getHours(), s = hh < 10 ? 0 : hh < 12 ? 1 : hh < 15 ? 2 : 3;
      var h = '<table><caption>Emploi du temps (fictif)</caption><tr><th></th>' + D.map(function (x, i) { return '<th' + (i === d ? ' class="fx-today" aria-current="date"' : '') + '>' + x + '</th>'; }).join('') + '</tr>';
      H.forEach(function (t, j) { h += '<tr><th>' + t + '</th>' + D.map(function (x, i) { var c = C[i][j]; return '<td class="' + (i === d ? 'fx-today' : '') + (i === d && j === s && c ? ' fx-now' : '') + '" style="--fx-i:' + (i * 4 + j) + '">' + (c || '') + '</td>'; }).join('') + '</tr>'; });
      el.innerHTML = h + '</table>';
    }
  });

  // Un cahier de textes : les devoirs à faire, cochés au fil de la semaine
  FX.register('homework-check', {
    setup: function (el) {
      var W = (el.dataset.fxItems || 'Maths:Exercices 4 à 7 p. 52:1|Français:Lire le chapitre 3:2|Anglais:Vocabulaire, unité 3:1|Histoire:Fiche sur 1789:4').split('|').map(function (r) { return r.split(':'); }).sort(function (a, b) { return a[2] - b[2]; }), ul = U.make('ul', '', el), p = U.make('p', '', el);
      p.setAttribute('aria-live', 'polite');
      var upd = function () { var n = ul.querySelectorAll('input:not(:checked)').length; p.textContent = n ? n + ' devoir' + (n > 1 ? 's' : '') + ' à faire' : 'Tout est fait, bravo !'; el.classList.toggle('fx-all', !n); };
      W.forEach(function (w) {
        var li = U.make('li', +w[2] <= 1 ? 'fx-soon' : '', ul);
        li.innerHTML = '<label><input type="checkbox"><span><b>' + w[0] + '</b> ' + w[1] + '</span><em>' + (+w[2] <= 1 ? 'demain' : 'dans ' + w[2] + ' j') + '</em></label>';
        li.querySelector('input').addEventListener('change', upd);
      });
      upd();
    }
  });

  // Une dictée de mots, lue par le navigateur
  FX.register('dictation-check', {
    setup: function (el) {
      var W = (el.dataset.fxItems || 'éléphant|parapluie|hôpital|bibliothèque').split('|'), k = 0, ok = !!window.speechSynthesis;
      el.innerHTML = '<button type="button" class="fx-dct-s">🔊 Écouter le mot</button><form><input aria-label="Votre orthographe" autocomplete="off" spellcheck="false"><button>Vérifier</button></form><output aria-live="polite"></output>';
      var s = el.querySelector('.fx-dct-s'), f = el.querySelector('form'), i = f.querySelector('input'), o = el.querySelector('output');
      var say = function () { if (!ok) { o.textContent = 'Synthèse vocale indisponible : le mot est « ' + W[k] + ' ».'; return; } var u = new SpeechSynthesisUtterance(W[k]); u.lang = 'fr-FR'; u.rate = .8; speechSynthesis.cancel(); speechSynthesis.speak(u); };
      s.addEventListener('click', say);
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        var good = i.value.trim().toLowerCase() === W[k];
        el.classList.remove('fx-ok', 'fx-ko'); void el.offsetWidth; el.classList.add(good ? 'fx-ok' : 'fx-ko');
        o.innerHTML = good ? 'Bravo, c\'est juste ! Mot suivant.' : 'On écrit : <b>' + W[k] + '</b>. Mot suivant.';
        k = (k + 1) % W.length; i.value = '';
      });
    }
  });

  // Une fraction en parts de tarte, à manipuler
  FX.register('fraction-pie', {
    setup: function (el) {
      var n = U.num(el, 'fxNum', 3), d = U.num(el, 'fxDen', 8);
      el.innerHTML = '<svg viewBox="-52 -52 104 104" aria-hidden="true"></svg><div class="fx-frp"><div><button type="button" data-a="n+" aria-label="Plus au numérateur">+</button><b></b><button type="button" data-a="n-" aria-label="Moins au numérateur">−</button></div><i></i><div><button type="button" data-a="d+" aria-label="Plus au dénominateur">+</button><b></b><button type="button" data-a="d-" aria-label="Moins au dénominateur">−</button></div></div><output aria-live="polite"></output>';
      var svg = el.querySelector('svg'), B = el.querySelectorAll('.fx-frp b'), o = el.querySelector('output');
      var draw = function () {
        var h = '';
        for (var i = 0; i < d; i++) {
          var a0 = i / d * 2 * Math.PI - Math.PI / 2, a1 = (i + 1) / d * 2 * Math.PI - Math.PI / 2;
          h += d === 1 ? '<circle r="48" class="' + (i < n ? 'fx-on' : '') + '"/>' : '<path class="' + (i < n ? 'fx-on' : '') + '" style="--fx-i:' + i + '" d="M0 0L' + (48 * Math.cos(a0)).toFixed(2) + ' ' + (48 * Math.sin(a0)).toFixed(2) + 'A48 48 0 0 1 ' + (48 * Math.cos(a1)).toFixed(2) + ' ' + (48 * Math.sin(a1)).toFixed(2) + 'Z"/>';
        }
        svg.innerHTML = h;
        B[0].textContent = n; B[1].textContent = d;
        o.textContent = n + '/' + d + ' = ' + (n / d).toLocaleString('fr-FR', { maximumFractionDigits: 3 }) + (n === d ? ' (un entier)' : '');
      };
      el.querySelector('.fx-frp').addEventListener('click', function (e) {
        var a = e.target.dataset.a;
        if (a === 'n+') n = Math.min(d, n + 1); if (a === 'n-') n = Math.max(0, n - 1);
        if (a === 'd+') d = Math.min(12, d + 1); if (a === 'd-') { d = Math.max(1, d - 1); n = Math.min(n, d); }
        if (a) draw();
      });
      draw();
    }
  });

  // Une table de Pythagore : on survole, la multiplication s'écrit
  FX.register('times-table', {
    setup: function (el) {
      var N = U.num(el, 'fxSize', 9), g = U.make('div', 'fx-ttb', el), o = U.make('output', '', el);
      g.style.setProperty('--fx-n', N + 1);
      o.setAttribute('aria-live', 'polite');
      o.textContent = 'Survolez ou touchez une case';
      for (var r = 0; r <= N; r++) for (var c = 0; c <= N; c++) {
        var x = U.make(r && c ? 'button' : 'b', '', g);
        x.textContent = r && c ? r * c : r || c || '×';
        x.dataset.r = r; x.dataset.c = c;
        if (r && c) { x.type = 'button'; x.setAttribute('aria-label', r + ' fois ' + c); }
      }
      var hl = function (e) {
        var t = e.target.closest('button'); if (!t) return;
        var r = t.dataset.r, c = t.dataset.c;
        g.querySelectorAll('[data-r]').forEach(function (y) { y.classList.toggle('fx-line', (y.dataset.r === r && +y.dataset.c <= +c) || (y.dataset.c === c && +y.dataset.r <= +r)); y.classList.toggle('fx-hit', y === t); });
        o.textContent = r + ' × ' + c + ' = ' + r * c;
      };
      g.addEventListener('mouseover', hl); g.addEventListener('focusin', hl); g.addEventListener('click', hl);
    }
  });

  // Une case d'élément chimique qui se retourne
  FX.register('element-tile', {
    setup: function (el) {
      var E = [[1, 'H', 'Hydrogène', '1,008', 'Le plus léger de tous les éléments.', '#4a90d9'], [6, 'C', 'Carbone', '12,011', 'La base de la chimie du vivant.', '#5d6b78'], [8, 'O', 'Oxygène', '15,999', 'Environ 21 % de l\'air que nous respirons.', '#d0453a'], [26, 'Fe', 'Fer', '55,845', 'Le métal le plus utilisé au monde.', '#a0623b'], [79, 'Au', 'Or', '196,97', 'Ne s\'oxyde pas à l\'air libre.', '#c9a227']], k = 0;
      el.innerHTML = '<button type="button" class="fx-elt"><span class="fx-elt-f"></span><span class="fx-elt-b"></span></button><div class="fx-elt-n" role="group" aria-label="Élément"></div>';
      var c = el.querySelector('.fx-elt'), F = c.children, nav = el.querySelector('.fx-elt-n');
      var show = function () { var e = E[k]; c.classList.remove('fx-turn'); c.style.setProperty('--fx-c', e[5]); F[0].innerHTML = '<small>' + e[0] + '</small><b>' + e[1] + '</b><span>' + e[2] + '</span><small>' + e[4 - 1] + '</small>'; F[1].textContent = e[4]; c.setAttribute('aria-label', e[2] + ', symbole ' + e[1] + ', numéro ' + e[0] + '. Retourner pour une anecdote'); nav.querySelectorAll('button').forEach(function (b, i) { b.setAttribute('aria-pressed', i === k); }); };
      E.forEach(function (e, i) { var b = U.make('button', '', nav); b.type = 'button'; b.textContent = e[1]; b.addEventListener('click', function () { k = i; show(); }); });
      c.addEventListener('click', function () { c.classList.toggle('fx-turn'); });
      show();
    }
  });

  // Placer un nombre sur une droite graduée
  FX.register('number-line', {
    setup: function (el) {
      var lo = U.num(el, 'fxMin', -10), hi = U.num(el, 'fxMax', 10), tg;
      el.innerHTML = '<p></p><div class="fx-nml"><input type="range" min="' + lo + '" max="' + hi + '" step="1" value="0" aria-label="Position sur la droite"><div class="fx-nml-t" aria-hidden="true"></div></div><button type="button">Valider</button><output aria-live="polite"></output>';
      var p = el.querySelector('p'), r = el.querySelector('input'), t = el.querySelector('.fx-nml-t'), o = el.querySelector('output');
      for (var i = lo; i <= hi; i++) { var s = U.make('span', i % 5 ? '' : 'fx-big', t); s.textContent = i % 5 ? '' : i; }
      var ask = function () { do { tg = Math.round(U.rand(lo, hi)); } while (tg === +r.value); p.innerHTML = 'Placez <b>' + tg + '</b> sur la droite'; };
      r.addEventListener('input', function () { o.textContent = 'Position : ' + r.value; el.classList.remove('fx-ok', 'fx-ko'); });
      el.querySelector('button').addEventListener('click', function () {
        var ok = +r.value === tg;
        el.classList.remove('fx-ok', 'fx-ko'); void el.offsetWidth; el.classList.add(ok ? 'fx-ok' : 'fx-ko');
        o.textContent = ok ? 'Exact ! Nouveau nombre.' : 'Vous êtes sur ' + r.value + ', ' + (r.value < tg ? 'allez plus à droite.' : 'allez plus à gauche.');
        if (ok) setTimeout(ask, 900);
      });
      ask();
    }
  });

  // Conjuguer un verbe en -er, terminaisons en couleur
  FX.register('conjugation-table', {
    setup: function (el) {
      var V = (el.dataset.fxItems || 'chanter|parler|aimer|jouer|danser').split('|'), P = [['je', 'e'], ['tu', 'es'], ['il / elle', 'e'], ['nous', 'ons'], ['vous', 'ez'], ['ils / elles', 'ent']];
      el.innerHTML = '<select aria-label="Verbe">' + V.map(function (v) { return '<option>' + v + '</option>'; }).join('') + '</select><table><caption>Présent de l\'indicatif</caption><tbody></tbody></table>';
      var s = el.querySelector('select'), tb = el.querySelector('tbody');
      var show = function () {
        var rad = s.value.slice(0, -2), vow = /^[aeéèêiîoôuyh]/i.test(rad);
        tb.innerHTML = P.map(function (p, i) { var pr = i === 0 && vow ? 'j\'' : p[0] + ' '; return '<tr style="--fx-i:' + i + '"><th>' + pr.trim() + '</th><td>' + rad + '<b>' + p[1] + '</b></td></tr>'; }).join('');
      };
      s.addEventListener('change', show);
      show();
    }
  });

  // Des indices qui se révèlent un par un
  FX.register('hint-ladder', {
    setup: function (el) {
      var q = el.dataset.fxQuestion || 'Je suis un nombre premier compris entre 20 et 30, et mes chiffres font 11 en tout.', H = (el.dataset.fxItems || 'Il n\'y en a que deux possibles : 23 et 29.|L\'un des deux fait 5 en tout.').split('|'), a = el.dataset.fxAnswer || '29', k = 0;
      el.innerHTML = '<p>' + q + '</p><ol aria-live="polite"></ol><button type="button"></button>';
      var ol = el.querySelector('ol'), b = el.querySelector('button');
      var lab = function () { b.textContent = k < H.length ? 'Indice ' + (k + 1) + ' / ' + H.length : k === H.length ? 'Voir la réponse' : 'Recommencer'; };
      b.addEventListener('click', function () {
        if (k < H.length) U.make('li', '', ol).textContent = H[k];
        else if (k === H.length) { var li = U.make('li', 'fx-ans', ol); li.textContent = 'Réponse : ' + a; }
        else { ol.innerHTML = ''; k = -1; }
        k++; lab();
      });
      lab();
    }
  });

  // Lever la main dans une classe virtuelle
  FX.register('raise-hand', {
    setup: function (el) {
      var Q = (el.dataset.fxItems || 'Noa|Sami').split('|'), me = 'Vous';
      el.innerHTML = '<button type="button" aria-pressed="false" class="fx-rhd">✋ Lever la main</button><ol aria-label="File de parole"></ol><p aria-live="polite"></p>';
      var b = el.querySelector('.fx-rhd'), ol = el.querySelector('ol'), p = el.querySelector('p');
      var draw = function () {
        ol.innerHTML = Q.map(function (n, i) { return '<li class="' + (n === me ? 'fx-me' : '') + '">' + (i ? '' : '<em>parle</em>') + n + '</li>'; }).join('');
        var i = Q.indexOf(me);
        b.setAttribute('aria-pressed', i >= 0); b.textContent = i >= 0 ? 'Baisser la main' : '✋ Lever la main';
        p.textContent = i < 0 ? '' : i === 0 ? 'C\'est à vous !' : 'Votre position : ' + (i + 1) + 'e';
      };
      b.addEventListener('click', function () { var i = Q.indexOf(me); if (i >= 0) Q.splice(i, 1); else Q.push(me); draw(); });
      el._fxNext = function () { if (Q.length) Q.shift(); draw(); };
      draw();
    },
    trigger: function (el) { el._fxNext(); }
  });

  // Le déroulé d'une séance, étape par étape
  FX.register('lesson-segments', {
    setup: function (el) {
      var S = (el.dataset.fxItems || 'Accueil:5|Notion:20|Exercice:15|Bilan:5').split('|').map(function (r) { var p = r.split(':'); return [p[0], +p[1]]; }), tot = S.reduce(function (a, s) { return a + s[1]; }, 0), speed = U.num(el, 'fxSpeed', 60), t = 0, run = false, last = 0;
      el.innerHTML = '<div class="fx-lsg">' + S.map(function (s) { return '<div style="flex:' + s[1] + '"><i></i><span>' + s[0] + '</span></div>'; }).join('') + '</div><div class="fx-lsg-c"><button type="button" aria-pressed="false">▶ Démarrer</button><p aria-live="polite"></p></div>';
      var B = el.querySelectorAll('.fx-lsg > div'), b = el.querySelector('button'), p = el.querySelector('p'), cur = -1;
      var draw = function () {
        var acc = 0, now = -1;
        S.forEach(function (s, i) { var q = Math.max(0, Math.min(1, (t - acc) / s[1])); B[i].style.setProperty('--fx-q', q); if (t >= acc && t < acc + s[1]) now = i; acc += s[1]; B[i].classList.toggle('fx-now', false); });
        if (now >= 0) B[now].classList.add('fx-now');
        if (now !== cur) { cur = now; p.textContent = now < 0 ? 'Séance terminée' : S[now][0] + ' · reste ' + Math.ceil(tot - t) + ' min'; }
        else if (now >= 0) p.textContent = S[now][0] + ' · reste ' + Math.ceil(tot - t) + ' min';
      };
      b.addEventListener('click', function () { if (t >= tot) t = 0; run = !run; b.setAttribute('aria-pressed', run); b.textContent = run ? '❚❚ Pause' : '▶ Reprendre'; last = performance.now(); });
      (function loop(n) { if (run) { t = Math.min(tot, t + (n - last) / 1000 * speed / 60); if (t >= tot) { run = false; b.setAttribute('aria-pressed', 'false'); b.textContent = '↺ Rejouer'; } draw(); } last = n; requestAnimationFrame(loop); })(performance.now());
      draw();
    }
  });

  // Associer chaque mot à sa définition
  FX.register('match-pairs', {
    setup: function (el) {
      var P = (el.dataset.fxItems || 'Delta:Embouchure en éventail|Estuaire:Embouchure évasée|Méandre:Courbe d\'un cours d\'eau').split('|').map(function (r) { return r.split(':'); }), R = P.map(function (p, i) { return i; }).sort(function () { return Math.random() - .5; }), sel = null, tries = 0, done = 0;
      el.innerHTML = '<div class="fx-mtp"><div></div><div></div></div><output aria-live="polite">Touchez un mot, puis sa définition.</output>';
      var C = el.querySelectorAll('.fx-mtp > div'), o = el.querySelector('output');
      P.forEach(function (p, i) { var b = U.make('button', '', C[0]); b.type = 'button'; b.textContent = p[0]; b.dataset.i = i; });
      R.forEach(function (i) { var b = U.make('button', '', C[1]); b.type = 'button'; b.textContent = P[i][1]; b.dataset.i = i; });
      C[0].addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b || b.disabled) return; C[0].querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); sel = b; });
      C[1].addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b || b.disabled || !sel) return;
        tries++;
        if (b.dataset.i === sel.dataset.i) { [b, sel].forEach(function (x) { x.disabled = true; x.classList.add('fx-ok'); x.style.setProperty('--fx-k', done); x.removeAttribute('aria-pressed'); }); done++; sel = null; o.textContent = done === P.length ? 'Tout est associé, en ' + tries + ' essais.' : 'Bonne paire !'; }
        else { b.classList.remove('fx-ko'); void b.offsetWidth; b.classList.add('fx-ko'); o.textContent = 'Ce n\'est pas cette définition.'; }
      });
    }
  });

  // Un abécédaire qui parle
  FX.register('letter-sound', {
    setup: function (el) {
      var W = 'arbre bateau chat dauphin étoile fleur girafe hibou île jardin kiwi lune maison nuage orange pomme quille robot soleil tortue usine vélo wagon xylophone yaourt zèbre'.split(' '), g = U.make('div', 'fx-lts', el), o = U.make('output', '', el), ok = !!window.speechSynthesis;
      o.setAttribute('aria-live', 'polite');
      o.textContent = 'Touchez une lettre';
      'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').forEach(function (L, i) {
        var b = U.make('button', '', g);
        b.type = 'button'; b.textContent = L; b.style.setProperty('--fx-h', i * 14);
        b.setAttribute('aria-label', L + ' comme ' + W[i]);
        b.addEventListener('click', function () {
          b.classList.remove('fx-go'); void b.offsetWidth; b.classList.add('fx-go');
          o.innerHTML = '<b>' + L + '</b> comme <span>' + W[i] + '</span>';
          if (ok) { var u = new SpeechSynthesisUtterance(L + ', comme ' + W[i]); u.lang = 'fr-FR'; u.rate = .85; speechSynthesis.cancel(); speechSynthesis.speak(u); }
        });
      });
    }
  });

  // Un angle à ouvrir, mesuré et nommé
  FX.register('angle-gauge', {
    setup: function (el) {
      el.innerHTML = '<svg viewBox="-10 -100 120 108" aria-hidden="true"><path class="fx-agg-p" d="M-5 0A105 105 0 0 1 105 0" /><line x1="0" y1="0" x2="100" y2="0"/><line class="fx-agg-r" x1="0" y1="0" x2="100" y2="0"/><path class="fx-agg-a"/><text x="30" y="-8"></text></svg><input type="range" min="0" max="180" value="' + U.num(el, 'fxAngle', 60) + '" aria-label="Ouverture de l\'angle"><output aria-live="polite"></output>';
      var r = el.querySelector('input'), ray = el.querySelector('.fx-agg-r'), arc = el.querySelector('.fx-agg-a'), tx = el.querySelector('text'), o = el.querySelector('output');
      var upd = function () {
        var a = +r.value, rad = a * Math.PI / 180, x = Math.cos(rad), y = -Math.sin(rad);
        ray.setAttribute('x2', (100 * x).toFixed(2)); ray.setAttribute('y2', (100 * y).toFixed(2));
        arc.setAttribute('d', a === 90 ? 'M18 0L18 -18L0 -18' : 'M25 0A25 25 0 ' + (a > 180 ? 1 : 0) + ' 0 ' + (25 * x).toFixed(2) + ' ' + (25 * y).toFixed(2));
        tx.setAttribute('x', (36 * Math.cos(rad / 2)).toFixed(1)); tx.setAttribute('y', (-36 * Math.sin(rad / 2) + 3).toFixed(1));
        tx.textContent = a + '°';
        var n = a === 0 ? 'nul' : a < 90 ? 'aigu' : a === 90 ? 'droit' : a < 180 ? 'obtus' : 'plat';
        el.dataset.fxKind = n;
        o.textContent = 'Angle ' + n + ' : ' + a + '°';
      };
      r.addEventListener('input', upd);
      upd();
    }
  });

  // Un certificat de réussite, avec son sceau
  FX.register('certificate-seal', {
    entrance: true,
    setup: function (el) {
      var n = el.dataset.fxName || 'Alex Martin', c = el.dataset.fxCourse || 'Initiation à la typographie', d = el.dataset.fxDate || new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
      el.innerHTML = '<small>Certificat de réussite</small><b>' + n + '</b><span>a suivi avec succès la formation</span><em>' + c + '</em><small>' + d + ' · exemple fictif</small><i aria-hidden="true">✓</i>';
    }
  });

  // Reconstituer un mot avec ses syllabes
  FX.register('word-builder', {
    setup: function (el) {
      var W = (el.dataset.fxItems || 'é-lé-phant|pa-pil-lon|cho-co-lat|to-ma-te').split('|'), k = 0;
      el.innerHTML = '<div class="fx-wbd-w" aria-live="polite"></div><div class="fx-wbd-s"></div><button type="button" class="fx-wbd-r">Effacer</button>';
      var w = el.querySelector('.fx-wbd-w'), s = el.querySelector('.fx-wbd-s');
      var load = function () {
        var S = W[k].split('-'), M = S.slice().sort(function () { return Math.random() - .5; });
        if (M.join('') === S.join('') && S.length > 1) M.reverse();
        w.innerHTML = ''; w.classList.remove('fx-ok'); s.innerHTML = '';
        M.forEach(function (x) { var b = U.make('button', '', s); b.type = 'button'; b.textContent = x; b.addEventListener('click', function () { b.disabled = true; U.make('span', '', w).textContent = x; if (!s.querySelector('button:not(:disabled)')) { var ok = w.textContent === S.join(''); w.classList.add(ok ? 'fx-ok' : 'fx-ko'); w.setAttribute('aria-label', ok ? 'Bravo : ' + S.join('') : 'Essayez encore'); setTimeout(function () { w.classList.remove('fx-ko'); if (ok) k = (k + 1) % W.length; load(); }, 1200); } }); });
      };
      el.querySelector('.fx-wbd-r').addEventListener('click', load);
      load();
    }
  });

  // Apprendre à lire l'heure, en toutes lettres
  FX.register('clock-reading', {
    setup: function (el) {
      var t = U.num(el, 'fxMinutes', 9 * 60 + 15), N = ['minuit', 'une', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'midi'], M = { 5: 'cinq', 10: 'dix', 15: 'et quart', 20: 'vingt', 25: 'vingt-cinq', 30: 'et demie', 35: 'moins vingt-cinq', 40: 'moins vingt', 45: 'moins le quart', 50: 'moins dix', 55: 'moins cinq' }, ticks = '';
      for (var i = 0; i < 12; i++) ticks += '<line x1="0" y1="-44" x2="0" y2="' + (i % 3 ? -40 : -37) + '" transform="rotate(' + i * 30 + ')"/>';
      el.innerHTML = '<svg viewBox="-50 -50 100 100" aria-hidden="true"><circle r="48"/>' + ticks + '<line class="fx-clr-h" x2="0" y2="-24"/><line class="fx-clr-m" x2="0" y2="-36"/><circle r="3" class="fx-clr-c"/></svg><p aria-live="polite"></p><div><button type="button" data-d="-5">− 5 min</button><button type="button" data-d="5">+ 5 min</button></div>';
      var H = el.querySelector('.fx-clr-h'), Mi = el.querySelector('.fx-clr-m'), p = el.querySelector('p'), deg = t;
      var name = function (h) { h = (h + 24) % 24; return h === 0 ? 'minuit' : h === 12 ? 'midi' : N[h % 12] + (h % 12 === 1 ? ' heure' : ' heures'); };
      var upd = function () {
        var h = Math.floor(t / 60) % 24, m = t % 60, s;
        if (!m) s = name(h);
        else if (m <= 30) s = name(h) + ' ' + M[m];
        else s = name(h + 1) + ' ' + M[m];
        if (/^(midi|minuit) et demie/.test(s)) s = s.replace('demie', 'demi');
        H.style.transform = 'rotate(' + deg / 2 + 'deg)'; Mi.style.transform = 'rotate(' + deg * 6 + 'deg)';
        p.textContent = 'Il est ' + s + '.';
      };
      el.querySelector('div').addEventListener('click', function (e) { var d = +e.target.dataset.d; if (!d) return; t = (t + d + 1440) % 1440; deg += d; upd(); });
      upd();
    }
  });

  // Une règle de lecture qui suit la ligne
  FX.register('reading-ruler', {
    setup: function (el) {
      var txt = el.querySelector('p') || el.firstElementChild, band = U.make('div', 'fx-rrl', el), b = document.createElement('button'), k = 0;
      U.ensurePositioned(el);
      b.type = 'button'; b.className = 'fx-rrl-b'; b.setAttribute('aria-pressed', 'true'); b.textContent = 'Règle de lecture';
      el.insertBefore(b, el.firstChild);
      txt.tabIndex = 0;
      var lh = function () { return parseFloat(getComputedStyle(txt).lineHeight) || 20; };
      var go = function (i) { var n = Math.max(1, Math.round(txt.offsetHeight / lh())); k = Math.max(0, Math.min(n - 1, i)); band.style.top = txt.offsetTop + k * lh() + 'px'; band.style.height = lh() + 'px'; };
      txt.addEventListener('mousemove', function (e) { go(Math.floor((e.clientY - txt.getBoundingClientRect().top) / lh())); });
      txt.addEventListener('keydown', function (e) { if (e.key === 'ArrowDown') { e.preventDefault(); go(k + 1); } if (e.key === 'ArrowUp') { e.preventDefault(); go(k - 1); } });
      b.addEventListener('click', function () { var on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); el.classList.toggle('fx-off', !on); });
      U.onResize(function () { go(k); });
      go(0);
    }
  });

  // Des mots découpés en syllabes colorées
  FX.register('syllable-split', {
    entrance: true,
    setup: function (el) {
      var W = (el.dataset.fxItems || 'pa-pil-lon|cho-co-lat|bi-bli-o-thè-que|to-bo-gan').split('|'), ok = !!window.speechSynthesis;
      el.innerHTML = W.map(function (w, j) { var S = w.split('-'); return '<button type="button" aria-label="' + S.join('') + ', en ' + S.length + ' syllabes">' + S.map(function (s, i) { return '<span style="--fx-i:' + (j * 4 + i) + '">' + s + '</span>'; }).join('') + '</button>'; }).join('');
      el.querySelectorAll('button').forEach(function (b) { b.addEventListener('click', function () { b.classList.remove('fx-go'); void b.offsetWidth; b.classList.add('fx-go'); if (ok) { var u = new SpeechSynthesisUtterance(b.textContent); u.lang = 'fr-FR'; u.rate = .75; speechSynthesis.cancel(); speechSynthesis.speak(u); } }); });
    }
  });

  // Un boulier : unités, dizaines, centaines
  FX.register('abacus', {
    setup: function (el) {
      var R = ['centaines', 'dizaines', 'unités'], V = (el.dataset.fxValue || '247').padStart(3, '0').slice(-3).split('').map(Number), box = U.make('div', 'fx-abc', el), o = U.make('output', '', el);
      o.setAttribute('aria-live', 'polite');
      var upd = function () {
        box.querySelectorAll('.fx-abc-r').forEach(function (r, j) { r.querySelectorAll('button').forEach(function (b, i) { b.classList.toggle('fx-on', i < V[j]); b.setAttribute('aria-pressed', i < V[j]); }); });
        o.innerHTML = '<b>' + (V[0] * 100 + V[1] * 10 + V[2]) + '</b> = ' + V[0] + ' c + ' + V[1] + ' d + ' + V[2] + ' u';
      };
      R.forEach(function (n, j) {
        var r = U.make('div', 'fx-abc-r', box);
        r.setAttribute('role', 'group'); r.setAttribute('aria-label', n);
        for (var i = 0; i < 9; i++) (function (i) { var b = U.make('button', '', r); b.type = 'button'; b.setAttribute('aria-label', (i + 1) + ' ' + n); b.style.setProperty('--fx-i', i); b.addEventListener('click', function () { V[j] = V[j] === i + 1 ? i : i + 1; upd(); }); })(i);
      });
      upd();
    }
  });
})(window.FX);
