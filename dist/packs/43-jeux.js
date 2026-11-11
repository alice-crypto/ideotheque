/* Pack 43 — Jeux */
(function (FX) {
  'use strict';
  var U = FX.util;

  // Lancer deux dés : ils roulent, puis s'arrêtent sur leur face
  FX.register('dice-roll', {
    setup: function (el) {
      var n = U.num(el, 'fxDice', 2), P = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
      var box = U.make('div', 'fx-dr4', el), b = U.make('button', '', el), o = U.make('output', '', el);
      o.setAttribute('aria-live', 'polite');
      for (var i = 0; i < n; i++) { var d = U.make('div', '', box); for (var k = 0; k < 9; k++) U.make('i', '', d); }
      var face = function (d, v) { Array.prototype.forEach.call(d.children, function (x, k) { x.classList.toggle('fx-on', P[v].indexOf(k) >= 0); }); };
      b.type = 'button'; b.textContent = 'Lancer';
      el._fxRoll = function () {
        var D = box.children, s = 0, V = [];
        Array.prototype.forEach.call(D, function (d) { var v = 1 + Math.floor(Math.random() * 6); V.push(v); s += v; d.classList.remove('fx-go'); void d.offsetWidth; d.classList.add('fx-go'); var t = 0; var iv = setInterval(function () { face(d, 1 + Math.floor(Math.random() * 6)); if (++t > 6 || U.reduced) { clearInterval(iv); face(d, v); } }, 70); });
        setTimeout(function () { o.textContent = V.join(' + ') + ' = ' + s; }, U.reduced ? 0 : 520);
      };
      b.addEventListener('click', el._fxRoll);
      Array.prototype.forEach.call(box.children, function (d) { face(d, 6); });
    },
    trigger: function (el) { el._fxRoll(); }
  });

  // Une jauge de vie : les dégâts laissent une traîne qui rattrape
  FX.register('health-bar', {
    setup: function (el) {
      var max = U.num(el, 'fxMax', 100), hp = U.num(el, 'fxValue', 80);
      el.innerHTML = '<div class="fx-hb" role="meter" aria-label="Points de vie" aria-valuemin="0" aria-valuemax="' + max + '"><i class="lag"></i><i class="hp"></i><b></b></div><div class="fx-hb-b"><button type="button" data-d="-18">Coup</button><button type="button" data-d="12">Soin</button></div>';
      var bar = el.querySelector('.fx-hb'), b = el.querySelector('b');
      var set = function (v) {
        var hurt = v < hp;
        hp = U.clamp(v, 0, max);
        el.style.setProperty('--fx-q', hp / max);
        el.classList.toggle('fx-low', hp / max < .25);
        bar.setAttribute('aria-valuenow', hp);
        b.textContent = hp + ' / ' + max;
        if (hurt) { bar.classList.remove('fx-hit'); void bar.offsetWidth; bar.classList.add('fx-hit'); }
      };
      el.addEventListener('click', function (e) { var x = e.target.closest('button'); if (x) set(hp + +x.dataset.d); });
      set(hp);
    }
  });

  // Une barre d'expérience : quand elle déborde, on passe un niveau
  FX.register('xp-level', {
    setup: function (el) {
      var lv = U.num(el, 'fxLevel', 3), xp = U.num(el, 'fxXp', 40), need = function (l) { return 50 + l * 25; };
      el.innerHTML = '<div class="fx-xp"><b></b><div class="fx-xp-b"><i></i></div></div><button type="button">+30 XP</button><output aria-live="polite"></output>';
      var bar = el.querySelector('.fx-xp-b i'), lb = el.querySelector('b'), o = el.querySelector('output');
      var show = function (up) {
        lb.textContent = 'Niv. ' + lv;
        bar.style.width = xp / need(lv) * 100 + '%';
        o.textContent = up ? 'Niveau ' + lv + ' atteint !' : xp + ' / ' + need(lv) + ' XP';
        if (up) { el.classList.remove('fx-up'); void el.offsetWidth; el.classList.add('fx-up'); }
      };
      el.querySelector('button').addEventListener('click', function () {
        xp += 30;
        var up = false;
        while (xp >= need(lv)) { xp -= need(lv); lv++; up = true; }
        show(up);
      });
      show();
    }
  });

  // Un succès débloqué qui glisse en bas de l'écran
  FX.register('achievement-toast', {
    setup: function (el) {
      var A = (el.dataset.fxItems || 'Premiers pas:Terminer le tutoriel|Explorateur:Visiter 10 lieux|Collectionneur:Trouver 50 objets').split('|').map(function (r) { return r.split(':'); }), k = 0, q = [], busy = false;
      el.innerHTML = '<div class="fx-at2" role="status" aria-live="polite"></div><button type="button">Débloquer un succès</button>';
      var box = el.firstChild;
      var next = function () {
        if (busy || !q.length) return;
        busy = true;
        var a = q.shift();
        box.innerHTML = '<div class="fx-at2-t"><i aria-hidden="true">★</i><div><small>Succès débloqué</small><b>' + a[0] + '</b><span>' + a[1] + '</span></div></div>';
        setTimeout(function () { box.firstChild.classList.add('fx-out2'); }, U.reduced ? 1600 : 2200);
        setTimeout(function () { box.innerHTML = ''; busy = false; next(); }, U.reduced ? 1700 : 2600);
      };
      el._fxShow = function () { q.push(A[k % A.length]); k++; next(); };
      el.querySelector('button').addEventListener('click', el._fxShow);
    },
    trigger: function (el) { el._fxShow(); }
  });

  // Un jeu de paires : retrouver les cartes identiques
  FX.register('memory-pairs', {
    setup: function (el) {
      var S = (el.dataset.fxItems || '☀|☂|★|♣').split('|'), D = S.concat(S), open = [], moves = 0, found = 0;
      for (var i = D.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = D[i]; D[i] = D[j]; D[j] = t; }
      var box = U.make('div', 'fx-mem', el), o = U.make('output', '', el);
      o.setAttribute('aria-live', 'polite');
      D.forEach(function (s, k) {
        var b = U.make('button', '', box);
        b.type = 'button'; b.dataset.s = s; b.setAttribute('aria-label', 'Carte ' + (k + 1)); b.innerHTML = '<span>' + s + '</span>';
        b.addEventListener('click', function () {
          if (open.length === 2 || b.classList.contains('fx-open')) return;
          b.classList.add('fx-open'); b.setAttribute('aria-label', 'Carte ' + (k + 1) + ', ' + s);
          open.push(b);
          if (open.length === 2) {
            moves++;
            var a = open[0], c = open[1];
            if (a.dataset.s === c.dataset.s) { a.disabled = c.disabled = true; open = []; found++; o.textContent = found === S.length ? 'Gagné en ' + moves + ' coups !' : 'Paire trouvée'; }
            else setTimeout(function () { a.classList.remove('fx-open'); c.classList.remove('fx-open'); a.setAttribute('aria-label', a.getAttribute('aria-label').split(',')[0]); c.setAttribute('aria-label', c.getAttribute('aria-label').split(',')[0]); open = []; o.textContent = moves + ' coups'; }, 750);
          }
        });
      });
      o.textContent = 'Retrouvez les ' + S.length + ' paires';
    }
  });

  // Un coffre qui s'ouvre sur une récompense, avec ses probabilités affichées
  FX.register('loot-chest', {
    setup: function (el) {
      var R = (el.dataset.fxItems || 'Commun:60:#9aa3ad|Rare:30:#3d8ce8|Épique:9:#a24be8|Légendaire:1:#f2b21f').split('|').map(function (r) { var p = r.split(':'); return [p[0], +p[1], p[2]]; });
      el.innerHTML = '<button type="button" class="fx-lc2" aria-label="Ouvrir le coffre"><i class="lid"></i><i class="box"></i><i class="glow"></i></button><output aria-live="polite"></output><small>' + R.map(function (r) { return r[0] + ' ' + r[1] + ' %'; }).join(' · ') + '</small>';
      var b = el.querySelector('button'), o = el.querySelector('output');
      el._fxOpen = function () {
        var x = Math.random() * 100, a = 0, w = R[0];
        R.some(function (r) { a += r[1]; if (x < a) { w = r; return true; } return false; });
        el.style.setProperty('--fx-c', w[2]);
        b.classList.remove('fx-open'); void b.offsetWidth; b.classList.add('fx-open');
        setTimeout(function () { o.innerHTML = 'Objet <b style="color:' + w[2] + '">' + w[0].toLowerCase() + '</b>'; }, U.reduced ? 0 : 500);
      };
      b.addEventListener('click', el._fxOpen);
    },
    trigger: function (el) { el._fxOpen(); }
  });

  // Une manette qui s'allume quand on presse les touches correspondantes
  FX.register('gamepad-buttons', {
    setup: function (el) {
      var M = { A: ['Sauter', 'k'], B: ['Courir', 'l'], X: ['Action', 'j'], Y: ['Menu', 'i'] };
      el.tabIndex = 0;
      el.setAttribute('aria-label', 'Manette : touches J, K, L, I');
      el.innerHTML = '<div class="fx-gp"><i class="dp"></i><div class="fx-gp-b">' + Object.keys(M).map(function (k) { return '<button type="button" data-k="' + k + '" aria-label="' + k + ', ' + M[k][0] + '">' + k + '</button>'; }).join('') + '</div></div><output aria-live="polite">Pressez J, K, L ou I</output>';
      var o = el.querySelector('output');
      var hit = function (k) { var b = el.querySelector('[data-k=' + k + ']'); b.classList.remove('fx-down'); void b.offsetWidth; b.classList.add('fx-down'); o.textContent = k + ' : ' + M[k][0]; };
      el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) hit(b.dataset.k); });
      el.addEventListener('keydown', function (e) { Object.keys(M).forEach(function (k) { if (e.key.toLowerCase() === M[k][1]) hit(k); }); });
    }
  });

  // Dessiner son avatar en pixels
  FX.register('pixel-avatar', {
    setup: function (el) {
      var N = U.num(el, 'fxSize', 10), P = ['#1b1b1b', '#f2c79c', '#d63a2f', '#2f74d6', '#f6f3ec'], c = 0, down = false;
      var g = U.make('div', 'fx-pa2', el), p = U.make('div', 'fx-pa2-p', el);
      g.style.setProperty('--fx-n', N);
      g.setAttribute('role', 'img'); g.setAttribute('aria-label', 'Grille de dessin ' + N + ' par ' + N);
      for (var i = 0; i < N * N; i++) U.make('i', '', g);
      P.forEach(function (col, i) { var b = U.make('button', '', p); b.type = 'button'; b.style.background = col; b.setAttribute('aria-label', 'Couleur ' + (i + 1)); b.setAttribute('aria-pressed', !i); b.addEventListener('click', function () { c = i; p.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); }); });
      var e = U.make('button', '', p); e.type = 'button'; e.textContent = 'Effacer'; e.addEventListener('click', function () { g.querySelectorAll('i').forEach(function (x) { x.style.background = ''; }); });
      var paint = function (t) { if (t && t.parentNode === g) t.style.background = P[c]; };
      g.addEventListener('pointerdown', function (ev) { down = true; paint(ev.target); });
      g.addEventListener('pointerover', function (ev) { if (down) paint(ev.target); });
      window.addEventListener('pointerup', function () { down = false; });
    }
  });

  // Un compteur de combo : enchaîner avant que la jauge ne s'épuise
  FX.register('combo-counter', {
    setup: function (el) {
      var n = 0, best = 0, end = 0, win = U.num(el, 'fxWindow', 900);
      el.innerHTML = '<div class="fx-cbc"><b>0</b><small>combo</small><i></i></div><button type="button">Frapper</button><output aria-live="polite">Record : 0</output>';
      var b = el.querySelector('b'), bar = el.querySelector('.fx-cbc i'), o = el.querySelector('output');
      el._fxHit = function () {
        n = Date.now() < end ? n + 1 : 1;
        end = Date.now() + win;
        b.textContent = n;
        el.style.setProperty('--fx-s', 1 + Math.min(n, 20) * .03);
        b.classList.remove('fx-go'); void b.offsetWidth; b.classList.add('fx-go');
        if (n > best) { best = n; o.textContent = 'Record : ' + best; }
      };
      el._fxTick = function () { var l = Math.max(0, end - Date.now()); bar.style.width = l / win * 100 + '%'; if (!l && n) { n = 0; b.textContent = 0; } };
      el.querySelector('button').addEventListener('click', el._fxHit);
    },
    tick: function (el) { if (el._fxTick) el._fxTick(); },
    trigger: function (el) { el._fxHit(); }
  });

  // Une mini-carte de jeu, avec son balayage et ses signaux
  FX.register('minimap-radar', {
    setup: function (el) {
      var n = U.num(el, 'fxCount', 7), box = U.make('div', 'fx-mm2', el), P = [];
      box.setAttribute('aria-hidden', 'true');
      U.make('u', '', box);
      for (var i = 0; i < n; i++) { var a = U.rand(0, 6.28), r = U.rand(10, 46), d = U.make('i', i % 3 ? '' : 'fx-ally', box); d.style.left = 50 + Math.cos(a) * r + '%'; d.style.top = 50 + Math.sin(a) * r + '%'; P.push({ e: d, a: (a * 180 / Math.PI + 450) % 360 }); }
      U.make('b', '', box);
      el._fxP = P;
    },
    tick: function (el, dt, t) {
      if (U.reduced) return;
      var ang = (t * 90) % 360;
      el.style.setProperty('--fx-a', ang + 'deg');
      el._fxP.forEach(function (p) { var d = (ang - p.a + 360) % 360; p.e.style.opacity = Math.max(.15, 1 - d / 300).toFixed(2); });
    }
  });

  // Une roue qui tourne et s'arrête sur un secteur tiré au sort
  FX.register('prize-wheel', {
    setup: function (el) {
      var S = (el.dataset.fxItems || 'Thé offert:3|Café offert:3|−10 %:2|Rejouer:2|Cookie:2').split('|').map(function (r) { var p = r.split(':'); return [p[0], +p[1]]; }), n = S.length, rot = 0, C = ['#e8752c', '#2f74d6', '#2fb35a', '#a24be8', '#e8b11f', '#d63a2f'];
      var g = 'conic-gradient(' + S.map(function (s, i) { return C[i % C.length] + ' ' + (i / n * 360) + 'deg ' + ((i + 1) / n * 360) + 'deg'; }).join(',') + ')';
      el.innerHTML = '<div class="fx-pw3"><div class="w" style="background:' + g + '">' + S.map(function (s, i) { return '<span style="--fx-r:' + ((i + .5) / n * 360) + 'deg">' + s[0] + '</span>'; }).join('') + '</div><i aria-hidden="true"></i></div><button type="button">Tourner</button><output aria-live="polite"></output>';
      var w = el.querySelector('.w'), b = el.querySelector('button'), o = el.querySelector('output'), tot = S.reduce(function (a, s) { return a + s[1]; }, 0);
      b.addEventListener('click', function () {
        var x = Math.random() * tot, k = 0;
        S.some(function (s, i) { x -= s[1]; if (x < 0) { k = i; return true; } return false; });
        rot += 360 * 5 + (360 - ((k + .5) / n * 360) - rot % 360);
        w.style.transform = 'rotate(' + rot + 'deg)';
        b.disabled = true;
        setTimeout(function () { o.innerHTML = 'Résultat : <b>' + S[k][0] + '</b>'; b.disabled = false; }, U.reduced ? 0 : 3200);
      });
    }
  });

  // Un plateau de parcours : le pion avance au dé, case par case
  FX.register('board-move', {
    setup: function (el) {
      var N = 20, pos = 0, special = { 5: 3, 11: -4, 16: 2 };
      var box = U.make('div', 'fx-bm3', el), b = U.make('button', '', el), o = U.make('output', '', el);
      o.setAttribute('aria-live', 'polite');
      for (var i = 0; i < N; i++) { var c = U.make('i', special[i] ? (special[i] > 0 ? 'fx-up2' : 'fx-dn2') : '', box); c.textContent = i + 1; var r = Math.floor(i / 5), x = r % 2 ? 4 - i % 5 : i % 5; c.style.gridRow = 4 - r; c.style.gridColumn = x + 1; }
      var pawn = U.make('u', '', box);
      var place = function () { var c = box.children[pos]; pawn.style.gridRow = c.style.gridRow; pawn.style.gridColumn = c.style.gridColumn; };
      b.type = 'button'; b.textContent = 'Lancer le dé';
      b.addEventListener('click', function () {
        var d = 1 + Math.floor(Math.random() * 6), k = 0;
        b.disabled = true;
        var step = function () {
          if (k < d && pos < N - 1) { pos++; k++; place(); setTimeout(step, U.reduced ? 0 : 220); return; }
          var msg = 'Dé : ' + d + ', case ' + (pos + 1);
          if (special[pos]) { pos = U.clamp(pos + special[pos], 0, N - 1); msg += special[pos] ? '' : ''; msg += ' · ' + (pos > 0 ? 'case spéciale, case ' + (pos + 1) : ''); place(); }
          if (pos === N - 1) msg = 'Arrivée !';
          o.textContent = msg;
          b.disabled = pos === N - 1;
        };
        step();
      });
      place();
    }
  });

  // Des compétences à temps de recharge, qui balaient leur icône
  FX.register('cooldown-icons', {
    setup: function (el) {
      var S = (el.dataset.fxItems || 'Bouclier:🛡:3|Éclair:⚡:6|Soin:✚:9').split('|').map(function (r) { var p = r.split(':'); return [p[0], p[1], +p[2]]; }), box = U.make('div', 'fx-cd2', el), o = U.make('output', '', el);
      o.setAttribute('aria-live', 'polite');
      S.forEach(function (s) {
        var b = U.make('button', '', box);
        b.type = 'button'; b.setAttribute('aria-label', s[0]); b.innerHTML = '<span>' + s[1] + '</span><i></i><b></b>';
        b.addEventListener('click', function () {
          var end = Date.now() + s[2] * 1000;
          b.disabled = true; o.textContent = s[0] + ' utilisé';
          var iv = setInterval(function () {
            var l = end - Date.now();
            b.style.setProperty('--fx-q', Math.max(0, l / (s[2] * 1000)));
            b.querySelector('b').textContent = l > 0 ? Math.ceil(l / 1000) : '';
            if (l <= 0) { clearInterval(iv); b.disabled = false; b.classList.remove('fx-ready'); void b.offsetWidth; b.classList.add('fx-ready'); o.textContent = s[0] + ' prêt'; }
          }, 50);
        });
      });
    }
  });

  // Une jauge d'endurance : maintenir pour courir, relâcher pour récupérer
  FX.register('stamina-ring', {
    setup: function (el) {
      el._fxS = 1; el._fxRun = false; el._fxRest = 0;
      el.innerHTML = '<button type="button" class="fx-sr5" aria-label="Maintenir pour courir"><svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="25"/><circle class="v" cx="30" cy="30" r="25" pathLength="1"/></svg><span>Courir</span></button>';
      var b = el.querySelector('button');
      var on = function () { el._fxRun = true; }, off = function () { el._fxRun = false; el._fxRest = .6; };
      b.addEventListener('pointerdown', on); b.addEventListener('pointerup', off); b.addEventListener('pointerleave', off);
      b.addEventListener('keydown', function (e) { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); on(); } });
      b.addEventListener('keyup', off);
    },
    tick: function (el, dt) {
      if (el._fxRun && el._fxS > 0) el._fxS = Math.max(0, el._fxS - dt * .35);
      else if (el._fxRest > 0) el._fxRest -= dt;
      else el._fxS = Math.min(1, el._fxS + dt * .25);
      if (!el._fxS) el._fxRun = false;
      el.style.setProperty('--fx-q', el._fxS.toFixed(3));
      el.classList.toggle('fx-empty', el._fxS < .2);
    }
  });

  // Un journal de quête : les objectifs cochés mènent à la récompense
  FX.register('quest-log', {
    setup: function (el) {
      var T = el.dataset.fxTitle || 'Le phare oublié', G = (el.dataset.fxItems || 'Parler au gardien|Trouver la clé rouillée|Allumer la lanterne').split('|'), R = el.dataset.fxReward || '150 pièces';
      el.innerHTML = '<h4>' + T + '</h4><ul></ul><output aria-live="polite"></output>';
      var ul = el.querySelector('ul'), o = el.querySelector('output');
      G.forEach(function (g) { var l = U.make('label', '', U.make('li', '', ul)); l.innerHTML = '<input type="checkbox"><span>' + g + '</span>'; });
      var go = function () {
        var n = ul.querySelectorAll(':checked').length, done = n === G.length;
        el.classList.toggle('fx-done', done);
        o.innerHTML = done ? 'Quête accomplie : <b>+' + R + '</b>' : n + ' / ' + G.length + ' · récompense : ' + R;
      };
      ul.addEventListener('change', go);
      go();
    }
  });

  // Un morpion contre une petite intelligence qui sait gagner et bloquer
  FX.register('tic-tac-toe', {
    setup: function (el) {
      var B = Array(9).fill(''), L = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]], over = false;
      var g = U.make('div', 'fx-ttt', el), o = U.make('output', '', el), r = U.make('button', 'fx-ttt-r', el);
      o.setAttribute('aria-live', 'polite');
      var win = function (p) { return L.filter(function (l) { return l.every(function (i) { return B[i] === p; }); })[0]; };
      var find = function (p) { var m = -1; L.some(function (l) { var v = l.map(function (i) { return B[i]; }); if (v.filter(function (x) { return x === p; }).length === 2 && v.indexOf('') >= 0) { m = l[v.indexOf('')]; return true; } return false; }); return m; };
      var draw = function (w) { Array.prototype.forEach.call(g.children, function (c, i) { c.textContent = B[i]; c.disabled = over || !!B[i]; c.classList.toggle('fx-win', !!w && w.indexOf(i) >= 0); c.setAttribute('aria-label', 'Case ' + (i + 1) + (B[i] ? ', ' + B[i] : '')); }); };
      var end = function () { var w = win('X') || win('O'); if (w) { over = true; o.textContent = B[w[0]] === 'X' ? 'Vous avez gagné' : 'L\'ordinateur gagne'; draw(w); return true; } if (B.indexOf('') < 0) { over = true; o.textContent = 'Match nul'; draw(); return true; } return false; };
      for (var i = 0; i < 9; i++) (function (i) { var c = U.make('button', '', g); c.type = 'button'; c.addEventListener('click', function () {
        B[i] = 'X'; if (end()) return;
        var m = find('O'); if (m < 0) m = find('X'); if (m < 0 && !B[4]) m = 4; if (m < 0) { var f = B.map(function (v, k) { return v ? -1 : k; }).filter(function (k) { return k >= 0; }); m = f[Math.floor(Math.random() * f.length)]; }
        B[m] = 'O'; if (!end()) { o.textContent = 'À vous'; draw(); }
      }); })(i);
      r.type = 'button'; r.textContent = 'Rejouer';
      r.addEventListener('click', function () { B = Array(9).fill(''); over = false; o.textContent = 'À vous de jouer (X)'; draw(); });
      o.textContent = 'À vous de jouer (X)';
      draw();
    }
  });

  // Une pendule d'échecs : chaque joueur appuie pour passer la main
  FX.register('chess-clock', {
    setup: function (el) {
      var T = [U.num(el, 'fxMinutes', 3) * 60000, U.num(el, 'fxMinutes', 3) * 60000], turn = -1, last = 0, iv;
      el.innerHTML = '<div class="fx-cc4"><button type="button" data-p="0"></button><button type="button" data-p="1"></button></div><output aria-live="polite">Blancs : appuyez pour lancer les Noirs</output>';
      var B = el.querySelectorAll('button'), o = el.querySelector('output'), N = ['Blancs', 'Noirs'];
      var f = function (ms) { var s = Math.ceil(ms / 1000); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
      var draw = function () { B.forEach(function (b, i) { b.textContent = f(T[i]); b.classList.toggle('fx-on', turn === i); b.classList.toggle('fx-low', T[i] < 20000); b.setAttribute('aria-label', N[i] + ', ' + f(T[i])); }); };
      var tick = function () { var n = Date.now(); T[turn] = Math.max(0, T[turn] - (n - last)); last = n; draw(); if (!T[turn]) { clearInterval(iv); o.textContent = N[turn] + ' : temps écoulé'; B.forEach(function (b) { b.disabled = true; }); } };
      B.forEach(function (b, i) { b.addEventListener('click', function () { if (turn !== -1 && turn !== i) return; turn = 1 - i; last = Date.now(); clearInterval(iv); iv = setInterval(tick, 100); o.textContent = 'Aux ' + N[turn]; draw(); }); });
      draw();
    }
  });

  // Répartir ses points entre les attributs, la toile se dessine
  FX.register('stat-radar', {
    setup: function (el) {
      var A = ['Force', 'Agilité', 'Esprit', 'Charme', 'Endurance'], V = [3, 3, 3, 3, 3], max = 6, pool = U.num(el, 'fxPool', 18);
      el.innerHTML = '<svg viewBox="-60 -60 120 120" aria-hidden="true"><g class="grid"></g><polygon class="v"/></svg><div class="fx-srd"></div><output aria-live="polite"></output>';
      var g = el.querySelector('.grid'), poly = el.querySelector('.v'), box = el.querySelector('.fx-srd'), o = el.querySelector('output'), n = A.length;
      var pt = function (i, r) { var a = i / n * 6.283 - 1.571; return (Math.cos(a) * r).toFixed(1) + ',' + (Math.sin(a) * r).toFixed(1); };
      for (var k = 1; k <= max; k++) g.innerHTML += '<polygon points="' + A.map(function (_, i) { return pt(i, k / max * 46); }).join(' ') + '"/>';
      A.forEach(function (a, i) { g.innerHTML += '<text x="' + pt(i, 52).split(',')[0] + '" y="' + pt(i, 52).split(',')[1] + '">' + a + '</text>'; });
      var draw = function () {
        var used = V.reduce(function (a, b) { return a + b; }, 0);
        poly.setAttribute('points', V.map(function (v, i) { return pt(i, v / max * 46); }).join(' '));
        box.querySelectorAll('div').forEach(function (d, i) { d.querySelector('b').textContent = V[i]; d.querySelectorAll('button')[0].disabled = V[i] <= 1; d.querySelectorAll('button')[1].disabled = V[i] >= max || used >= pool; });
        o.textContent = (pool - used) + ' points à répartir';
      };
      A.forEach(function (a, i) {
        var d = U.make('div', '', box);
        d.innerHTML = '<span>' + a + '</span><button type="button" aria-label="Retirer en ' + a + '">−</button><b></b><button type="button" aria-label="Ajouter en ' + a + '">+</button>';
        var B = d.querySelectorAll('button');
        B[0].addEventListener('click', function () { V[i]--; draw(); });
        B[1].addEventListener('click', function () { V[i]++; draw(); });
      });
      draw();
    }
  });

  // Un écran de fin de manche, avec retour au jeu dans quelques secondes
  FX.register('respawn-overlay', {
    setup: function (el) {
      var s = U.num(el, 'fxSeconds', 5), iv;
      el.innerHTML = '<div class="fx-ro"><b>' + (el.dataset.fxTitle || 'Manche perdue') + '</b><span role="timer"></span><button type="button">Reprendre</button></div>';
      var t = el.querySelector('span'), b = el.querySelector('button');
      el._fxStart = function () {
        var end = Date.now() + s * 1000;
        el.classList.remove('fx-back');
        clearInterval(iv);
        iv = setInterval(function () { var l = Math.ceil((end - Date.now()) / 1000); t.textContent = l > 0 ? 'Retour dans ' + l : 'C\'est reparti'; if (l <= 0) { clearInterval(iv); el.classList.add('fx-back'); } }, 200);
      };
      b.addEventListener('click', function () { clearInterval(iv); t.textContent = 'C\'est reparti'; el.classList.add('fx-back'); });
      el._fxStart();
    },
    trigger: function (el) { el._fxStart(); }
  });

  // Des pièces à ramasser, qui volent jusqu'au compteur
  FX.register('coin-collect', {
    setup: function (el) {
      var n = 0, box = U.make('div', 'fx-cc5', el), hud = U.make('output', '', el);
      hud.setAttribute('aria-live', 'polite');
      hud.textContent = '× 0';
      var spawn = function (c) { c.style.left = U.rand(8, 86) + '%'; c.style.top = U.rand(14, 80) + '%'; c.className = ''; c.disabled = false; };
      for (var i = 0; i < 5; i++) {
        var c = U.make('button', '', box);
        c.type = 'button'; c.setAttribute('aria-label', 'Pièce');
        spawn(c);
        c.addEventListener('click', function () { var b = this; b.disabled = true; b.className = 'fx-got'; n++; hud.textContent = '× ' + n; hud.classList.remove('fx-go'); void hud.offsetWidth; hud.classList.add('fx-go'); setTimeout(function () { spawn(b); }, U.reduced ? 100 : 900); });
      }
    }
  });

  // Une boîte de dialogue de jeu : le texte s'écrit, on appuie pour la suite
  FX.register('dialog-box', {
    setup: function (el) {
      var L = (el.dataset.fxItems || 'Gardienne:Tu es enfin venu.|Gardienne:Le phare attend sa lumière depuis longtemps.|Gardienne:Prends cette lanterne, et monte.').split('|').map(function (r) { var k = r.indexOf(':'); return [r.slice(0, k), r.slice(k + 1)]; }), k = 0, c = 0, iv;
      el.innerHTML = '<div class="fx-dg2" role="log" aria-live="polite"><b></b><p></p><button type="button" aria-label="Suite">▼</button></div>';
      var b = el.querySelector('b'), p = el.querySelector('p'), btn = el.querySelector('button');
      var type = function () {
        var t = L[k][1];
        b.textContent = L[k][0]; c = 0; p.textContent = '';
        el.classList.remove('fx-ready');
        clearInterval(iv);
        if (U.reduced) { p.textContent = t; el.classList.add('fx-ready'); return; }
        iv = setInterval(function () { c++; p.textContent = t.slice(0, c); if (c >= t.length) { clearInterval(iv); el.classList.add('fx-ready'); } }, 28);
      };
      btn.addEventListener('click', function () {
        if (!el.classList.contains('fx-ready')) { clearInterval(iv); p.textContent = L[k][1]; el.classList.add('fx-ready'); return; }
        k = (k + 1) % L.length; type();
      });
      type();
    }
  });

  // Trois emplacements de sauvegarde, avec leur progression et leur date
  FX.register('save-slots', {
    setup: function (el) {
      var key = el.dataset.fxKey, S = [null, null, null], ul = U.make('ul', '', el), o = U.make('output', '', el);
      if (key) try { S = JSON.parse(localStorage.getItem(key)) || S; } catch (err) {}
      o.setAttribute('aria-live', 'polite');
      var draw = function () {
        ul.innerHTML = '';
        S.forEach(function (s, i) {
          var li = U.make('li', s ? '' : 'fx-empty', ul), b = U.make('button', '', li);
          b.type = 'button';
          b.innerHTML = '<b>Emplacement ' + (i + 1) + '</b>' + (s ? '<span>Chapitre ' + s.c + ' · ' + s.p + ' %</span><small>' + new Date(s.d).toLocaleString('fr-FR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) + '</small>' : '<span>Vide</span>');
          b.addEventListener('click', function () {
            S[i] = { c: 1 + Math.floor(Math.random() * 6), p: Math.floor(Math.random() * 100), d: Date.now() };
            if (key) try { localStorage.setItem(key, JSON.stringify(S)); } catch (err) {}
            draw();
            ul.children[i].classList.add('fx-saved');
            ul.children[i].querySelector('button').focus();
            o.textContent = 'Sauvegardé dans l\'emplacement ' + (i + 1);
          });
        });
      };
      draw();
    }
  });

  // Choisir la difficulté : chaque niveau dit ce qui vous attend
  FX.register('difficulty-select', {
    setup: function (el) {
      var D = [['Balade', 'Pour découvrir l\'histoire', 1], ['Aventure', 'Un vrai défi, juste ce qu\'il faut', 2], ['Épreuve', 'Pour les joueurs aguerris', 3]];
      el.innerHTML = '<div class="fx-ds3" role="radiogroup" aria-label="Difficulté"></div><output aria-live="polite"></output>';
      var g = el.firstChild, o = el.lastChild;
      D.forEach(function (d, i) {
        var b = U.make('button', '', g);
        b.type = 'button'; b.setAttribute('role', 'radio');
        b.innerHTML = '<i aria-hidden="true">' + '☠'.repeat(d[2]) + '</i><b>' + d[0] + '</b>';
        b.addEventListener('click', function () { g.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-checked', x === b); }); el.dataset.fxLevel = i; o.textContent = d[0] + ' : ' + d[1]; });
        if (i === 1) b.click();
      });
    }
  });

  // Un écran titre qui attend qu'on appuie pour commencer
  FX.register('press-start', {
    setup: function (el) {
      var t = el.dataset.fxTitle || 'PHARE', s = el.dataset.fxLabel || 'Appuyez sur Entrée';
      el.innerHTML = '<b>' + t + '</b><button type="button">' + s + '</button>';
      var b = el.querySelector('button');
      var go = function () { el.classList.add('fx-go'); b.textContent = 'C\'est parti'; el.dispatchEvent(new CustomEvent('fx:start', { bubbles: true })); };
      b.addEventListener('click', go);
    }
  });
})(window.FX);
