/* Pack 39 — Beauté */
(function (FX) {
  'use strict';
  var U = FX.util;

  // Trouver sa teinte : clarté et sous-ton, et la teinte la plus proche
  FX.register('shade-match', {
    setup: function (el) {
      var G = (el.dataset.fxItems || '110N:#f3d7c0|120W:#efcfae|210C:#e4bea0|230W:#dcb08a|320N:#c79570|340W:#b98358|420C:#946649|450W:#7a5236|520N:#5e3e2a').split('|').map(function (r) { return r.split(':'); });
      el.innerHTML = '<label>Clarté <input data-k="l" type="range" min="0" max="100" value="40"></label><div class="fx-shm" role="radiogroup" aria-label="Sous-ton"><button type="button" role="radio" data-u="C">Froid</button><button type="button" role="radio" data-u="N" aria-checked="true">Neutre</button><button type="button" role="radio" data-u="W">Chaud</button></div><div class="fx-shm-r" aria-hidden="true"></div><output aria-live="polite"></output>';
      var r = el.querySelector('input'), box = el.querySelector('.fx-shm-r'), o = el.querySelector('output'), u = 'N';
      G.forEach(function (g) { U.make('i', '', box).style.background = g[1]; });
      var go = function () {
        var t = +r.value / 100 * (G.length - 1), best = 0, sc = 1e9;
        G.forEach(function (g, i) { var s = Math.abs(i - t) + (g[0].slice(-1) === u ? 0 : .9); if (s < sc) { sc = s; best = i; } });
        Array.prototype.forEach.call(box.children, function (x, i) { x.classList.toggle('fx-on', i === best); });
        el.style.setProperty('--fx-c', G[best][1]);
        o.innerHTML = 'Teinte conseillée : <b>' + G[best][0] + '</b>';
      };
      el.querySelectorAll('[data-u]').forEach(function (b) { b.addEventListener('click', function () { u = b.dataset.u; el.querySelectorAll('[data-u]').forEach(function (x) { x.setAttribute('aria-checked', x === b); }); go(); }); });
      r.addEventListener('input', go);
      go();
    }
  });

  // Essayer une teinte de rouge à lèvres, mate ou brillante
  FX.register('lip-swatch', {
    setup: function (el) {
      var C = (el.dataset.fxItems || 'Coquelicot:#c8202a|Framboise:#a8204f|Nude:#c08a74|Prune:#5e2140|Corail:#e6604a').split('|').map(function (r) { return r.split(':'); });
      el.innerHTML = '<svg viewBox="0 0 120 54" aria-hidden="true"><path d="M8 26C26 8 44 6 60 16 76 6 94 8 112 26 92 46 76 50 60 50 44 50 28 46 8 26Z"/><path class="fx-ls-l" d="M8 26C30 30 46 32 60 30 74 32 90 30 112 26"/><ellipse class="fx-ls-g" cx="78" cy="38" rx="12" ry="3"/></svg><div class="fx-ls" role="radiogroup" aria-label="Teinte"></div><label><input type="checkbox"> Fini brillant</label><output aria-live="polite"></output>';
      var g = el.querySelector('.fx-ls'), o = el.querySelector('output'), gloss = el.querySelector('input');
      C.forEach(function (c, i) {
        var b = U.make('button', '', g);
        b.type = 'button'; b.setAttribute('role', 'radio'); b.setAttribute('aria-label', c[0]); b.style.background = c[1];
        b.addEventListener('click', function () { g.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-checked', x === b); }); el.style.setProperty('--fx-c', c[1]); o.textContent = c[0] + (gloss.checked ? ', brillant' : ', mat'); });
        if (!i) b.click();
      });
      gloss.addEventListener('change', function () { el.classList.toggle('fx-gloss', gloss.checked); g.querySelector('[aria-checked=true]').click(); });
    }
  });

  // Une routine de soin, matin ou soir, à cocher
  FX.register('skin-routine', {
    setup: function (el) {
      var R = { Matin: ['Nettoyer', 'Sérum', 'Crème', 'Protection solaire'], Soir: ['Démaquiller', 'Nettoyer', 'Sérum', 'Crème de nuit'] }, h = new Date().getHours(), k = h < 15 ? 'Matin' : 'Soir';
      el.innerHTML = '<div class="fx-sr4" role="radiogroup" aria-label="Moment"></div><ol></ol><output aria-live="polite"></output>';
      var g = el.querySelector('.fx-sr4'), ol = el.querySelector('ol'), o = el.querySelector('output');
      var count = function () { var n = ol.querySelectorAll(':checked').length, t = R[k].length; el.style.setProperty('--fx-q', n / t); o.textContent = n === t ? 'Routine terminée' : n + ' sur ' + t; };
      var show = function () {
        g.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-checked', x.textContent === k); });
        ol.innerHTML = '';
        R[k].forEach(function (s, i) { var l = U.make('label', '', U.make('li', '', ol)); l.innerHTML = '<input type="checkbox"><span>' + (i + 1) + '. ' + s + '</span>'; l.parentNode.style.setProperty('--fx-i', i); });
        count();
      };
      Object.keys(R).forEach(function (n) { var b = U.make('button', '', g); b.type = 'button'; b.setAttribute('role', 'radio'); b.textContent = n; b.addEventListener('click', function () { k = n; show(); }); });
      ol.addEventListener('change', count);
      show();
    }
  });

  // Trois questions pour connaître son type de peau
  FX.register('skin-type-quiz', {
    setup: function (el) {
      var Q = [['En fin de journée, votre peau brille :', ['Pas du tout', 'Sur le front et le nez', 'Partout']], ['Après la douche, elle tiraille :', ['Souvent', 'Parfois', 'Jamais']], ['Vos pores sont :', ['Fins', 'Visibles sur le nez', 'Visibles partout']]], T = ['sèche', 'mixte', 'grasse'], i = 0, s = 0;
      var box = U.make('div', 'fx-stq', el);
      box.setAttribute('aria-live', 'polite');
      var show = function () {
        box.innerHTML = '';
        el.style.setProperty('--fx-q', i / Q.length);
        if (i === Q.length) { box.innerHTML = '<p>Peau plutôt <b>' + T[Math.round(s / Q.length)] + '</b></p><small>Indication simple, pas un diagnostic.</small><button type="button">Recommencer</button>'; box.querySelector('button').addEventListener('click', function () { i = 0; s = 0; show(); }); return; }
        U.make('p', '', box).textContent = Q[i][0];
        Q[i][1].forEach(function (a, k) { var b = U.make('button', '', box); b.type = 'button'; b.textContent = a; b.addEventListener('click', function () { s += k; i++; show(); }); });
      };
      show();
    }
  });

  // La crème solaire : le temps depuis la dernière application
  FX.register('spf-reapply', {
    setup: function (el) {
      var H = U.num(el, 'fxHours', 2), last = 0;
      el.innerHTML = '<div class="fx-spf" aria-hidden="true"><i></i></div><b role="timer">—</b><button type="button">Je viens d\'en remettre</button><output aria-live="polite"></output>';
      var t = el.querySelector('b'), o = el.querySelector('output');
      var go = function () {
        if (!last) { o.textContent = 'Appuyez après avoir appliqué la crème'; return; }
        var left = last + H * 3600000 - Date.now(), q = U.clamp(left / (H * 3600000), 0, 1), m = Math.max(0, Math.ceil(left / 60000));
        el.style.setProperty('--fx-q', q);
        el.classList.toggle('fx-late', left <= 0);
        t.textContent = left <= 0 ? 'À remettre' : Math.floor(m / 60) + ' h ' + String(m % 60).padStart(2, '0');
        o.textContent = left <= 0 ? 'Il est temps de remettre de la crème' : '';
      };
      el.querySelector('button').addEventListener('click', function () { last = Date.now(); go(); });
      setInterval(go, 30000);
      go();
    }
  });

  // Un miroir embué qu'on essuie du doigt
  FX.register('mirror-fog', {
    setup: function (el) {
      var c = U.make('canvas', '', el), x, W, H;
      c.setAttribute('aria-hidden', 'true');
      U.ensurePositioned(el);
      var fog = function (a) { x.globalCompositeOperation = 'source-over'; x.fillStyle = 'rgba(225,232,236,' + a + ')'; x.fillRect(0, 0, W, H); };
      var size = function () { var r = el.getBoundingClientRect(), d = window.devicePixelRatio || 1; W = r.width; H = r.height; c.width = W * d; c.height = H * d; x = c.getContext('2d'); x.scale(d, d); fog(.92); };
      size(); U.onResize(size);
      var wipe = function (e) { var r = c.getBoundingClientRect(); x.globalCompositeOperation = 'destination-out'; x.beginPath(); x.arc(e.clientX - r.left, e.clientY - r.top, 18, 0, 6.3); x.fill(); };
      c.addEventListener('pointermove', wipe);
      c.addEventListener('pointerdown', wipe);
      el._fxFog = fog;
    },
    tick: function (el, dt) { if (el._fxFog && !U.reduced) el._fxFog(dt * .04); }
  });

  // Des bulles de savon qui montent et éclatent au toucher
  FX.register('foam-bubbles', {
    setup: function (el) {
      var n = U.num(el, 'fxCount', 14), box = U.make('div', 'fx-fb2', el);
      box.setAttribute('aria-hidden', 'true');
      U.ensurePositioned(el);
      var spawn = function (b) {
        b.style.left = U.rand(4, 92) + '%';
        b.style.setProperty('--fx-s', U.rand(10, 30).toFixed(0) + 'px');
        b.style.setProperty('--fx-t', U.rand(5, 10).toFixed(1) + 's');
        b.style.setProperty('--fx-d', -U.rand(0, 10).toFixed(1) + 's');
        b.className = '';
      };
      for (var i = 0; i < n; i++) { var b = U.make('i', '', box); spawn(b); }
      box.addEventListener('pointerdown', function (e) { if (e.target.tagName === 'I') { var t = e.target; t.className = 'fx-pop'; setTimeout(function () { spawn(t); }, 300); } });
    }
  });

  // Poser un vernis ongle après ongle
  FX.register('nail-polish', {
    setup: function (el) {
      var C = (el.dataset.fxItems || 'Rouge cerise:#b5162a|Rose poudré:#e3a3a8|Bleu nuit:#1d2b5c|Vert sauge:#8aa58a|Doré:#c9a24b').split('|').map(function (r) { return r.split(':'); });
      el.innerHTML = '<div class="fx-np2" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div><div class="fx-np2-c" role="radiogroup" aria-label="Couleur de vernis"></div><output aria-live="polite"></output>';
      var N = el.querySelectorAll('.fx-np2 i'), g = el.querySelector('.fx-np2-c'), o = el.querySelector('output');
      C.forEach(function (c, i) {
        var b = U.make('button', '', g);
        b.type = 'button'; b.setAttribute('role', 'radio'); b.setAttribute('aria-label', c[0]); b.style.setProperty('--fx-c', c[1]);
        b.addEventListener('click', function () {
          g.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-checked', x === b); });
          N.forEach(function (n, k) { setTimeout(function () { n.style.setProperty('--fx-c', c[1]); n.classList.remove('fx-go'); void n.offsetWidth; n.classList.add('fx-go'); }, U.reduced ? 0 : k * 130); });
          o.textContent = c[0];
        });
        if (!i) b.click();
      });
    }
  });

  // Régler la longueur des cheveux et lire le nom de la coupe
  FX.register('hair-length', {
    setup: function (el) {
      var N = [[5, 'Très court'], [15, 'Carré court'], [25, 'Carré long'], [40, 'Mi-long'], [70, 'Long']];
      el.innerHTML = '<div class="fx-hl3" aria-hidden="true"><i class="h"></i><i class="f"></i></div><label>Longueur <b></b><input type="range" min="3" max="70"></label><output aria-live="polite"></output>';
      var r = el.querySelector('input'), o = el.querySelector('output');
      r.value = U.num(el, 'fxCm', 25);
      var go = function () {
        var v = +r.value, k = N.filter(function (n) { return v <= n[0]; })[0] || N[N.length - 1];
        el.style.setProperty('--fx-q', v / 70);
        el.querySelector('label b').textContent = v + ' cm';
        o.textContent = k[1];
      };
      r.addEventListener('input', go);
      go();
    }
  });

  // La pyramide d'un parfum : tête, cœur et fond
  FX.register('perfume-pyramid', {
    entrance: true,
    setup: function (el) {
      var L = [['Tête', el.dataset.fxTop || 'Bergamote, poivre rose', '15 min'], ['Cœur', el.dataset.fxHeart || 'Iris, fleur d\'oranger', '3 h'], ['Fond', el.dataset.fxBase || 'Santal, vanille, musc', '8 h et plus']];
      el.innerHTML = '<ol>' + L.map(function (l, i) { return '<li style="--fx-i:' + i + '"><b>' + l[0] + '</b><span>' + l[1] + '</span><small>' + l[2] + '</small></li>'; }).join('') + '</ol>';
    }
  });

  // Un vaporisateur : chaque pression projette un nuage
  FX.register('spritz-mist', {
    setup: function (el) {
      el.innerHTML = '<button type="button" aria-label="Vaporiser"><span class="fx-sm2-b"></span><span class="fx-sm2-c"></span></button><canvas aria-hidden="true"></canvas>';
      var c = el.querySelector('canvas'), x = c.getContext('2d'), P = [];
      c.width = 160; c.height = 90;
      el._fxP = P; el._fxX = x;
      el.querySelector('button').addEventListener('click', function () { FX.trigger(el); });
    },
    trigger: function (el) {
      el.classList.remove('fx-go'); void el.offsetWidth; el.classList.add('fx-go');
      for (var i = 0; i < 70; i++) el._fxP.push({ x: 4, y: 40, vx: U.rand(60, 220), vy: U.rand(-60, 60), l: U.rand(.4, 1.1), r: U.rand(.6, 2) });
    },
    tick: function (el, dt) {
      var x = el._fxX, P = el._fxP;
      if (!x) return;
      x.clearRect(0, 0, 160, 90);
      for (var i = P.length - 1; i >= 0; i--) {
        var p = P[i];
        p.l -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= .96; p.vy *= .96;
        if (p.l <= 0) { P.splice(i, 1); continue; }
        x.fillStyle = 'rgba(205,225,255,' + Math.min(.8, p.l) + ')';
        x.beginPath(); x.arc(p.x, p.y, p.r + (1 - p.l) * 3, 0, 6.3); x.fill();
      }
    }
  });

  // Un niveau d'hydratation de la peau, avec un conseil
  FX.register('hydration-meter', {
    entrance: true,
    setup: function (el) {
      var v = U.num(el, 'fxValue', 42), k = v < 35 ? ['Déshydratée', 'Boire et nourrir la peau'] : v < 60 ? ['Correcte', 'Garder sa routine'] : ['Bien hydratée', 'Tout va bien'];
      el.style.setProperty('--fx-q', v / 100);
      el.setAttribute('role', 'meter'); el.setAttribute('aria-valuemin', 0); el.setAttribute('aria-valuemax', 100); el.setAttribute('aria-valuenow', v);
      el.setAttribute('aria-label', 'Hydratation ' + v + ' %, ' + k[0]);
      el.innerHTML = '<div class="fx-hm" aria-hidden="true"><i></i></div><b>' + v + ' %</b><span>' + k[0] + '</span><small>' + k[1] + ' (valeur fictive)</small>';
    }
  });

  // Une palette de fards : chaque godet donne son nom et son fini
  FX.register('eyeshadow-palette', {
    setup: function (el) {
      var P = (el.dataset.fxItems || 'Sable:#d9b99a:mat|Cuivre:#b0643c:irisé|Prune:#5e2a46:mat|Bronze:#8c6239:métal|Rose:#d48c96:satin|Nuit:#26283a:mat').split('|').map(function (r) { return r.split(':'); });
      el.innerHTML = '<div class="fx-esp" role="radiogroup" aria-label="Fards"></div><output aria-live="polite">Touchez un fard</output>';
      var g = el.firstChild, o = el.lastChild;
      P.forEach(function (p) {
        var b = U.make('button', 'fx-' + (p[2] === 'mat' ? 'm' : 's'), g);
        b.type = 'button'; b.setAttribute('role', 'radio'); b.setAttribute('aria-label', p[0] + ', fini ' + p[2]); b.style.setProperty('--fx-c', p[1]);
        b.addEventListener('click', function () { g.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-checked', x === b); }); o.innerHTML = '<b>' + p[0] + '</b>, fini ' + p[2]; });
      });
    }
  });

  // Un coup de pinceau à blush qui colore le titre
  FX.register('blush-stroke', {
    entrance: true,
    setup: function (el) {
      var b = U.make('i', 'fx-bls', el);
      b.setAttribute('aria-hidden', 'true');
      U.ensurePositioned(el);
    }
  });

  // Composer sa séance de soins : la durée et le prix s'additionnent
  FX.register('treatment-menu', {
    setup: function (el) {
      var T = (el.dataset.fxItems || 'Gommage:30:45|Soin visage:50:75|Massage du dos:30:50|Bain hammam:20:25').split('|').map(function (r) { var p = r.split(':'); return [p[0], +p[1], +p[2]]; }), ul = U.make('ul', '', el), bar = U.make('div', 'fx-tm2', el), o = U.make('output', '', el);
      bar.setAttribute('aria-hidden', 'true');
      o.setAttribute('aria-live', 'polite');
      T.forEach(function (t) { var l = U.make('label', '', U.make('li', '', ul)); l.innerHTML = '<input type="checkbox"><span>' + t[0] + '</span><small>' + t[1] + ' min · ' + t[2] + ' €</small>'; });
      var go = function () {
        var m = 0, e = 0;
        bar.innerHTML = '';
        ul.querySelectorAll('input').forEach(function (c, i) { if (c.checked) { m += T[i][1]; e += T[i][2]; U.make('i', '', bar).style.flex = T[i][1] + ' 1 0'; } });
        var end = new Date(Date.now() + 3600000);
        end.setMinutes(0); end = new Date(+end + m * 60000);
        o.innerHTML = m ? '<b>' + m + ' min</b> · ' + e + ' € · fin vers ' + end.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }) : 'Choisissez vos soins';
      };
      ul.addEventListener('change', go);
      go();
    }
  });

  // Un pot de crème dont la spirale tourne doucement
  FX.register('cream-swirl', {
    setup: function (el) {
      el.setAttribute('aria-hidden', 'true');
      var p = 'M50 50', a = 0, r = 2;
      for (var i = 0; i < 70; i++) { a += .35; r += .6; p += 'L' + (50 + Math.cos(a) * r).toFixed(1) + ' ' + (50 + Math.sin(a) * r * .9).toFixed(1); }
      el.innerHTML = '<div class="fx-cr3"><svg viewBox="0 0 100 100"><path d="' + p + '"/></svg></div>';
    }
  });

  // Recharger plutôt que racheter : ce qu'on évite sur l'année
  FX.register('refill-saving', {
    setup: function (el) {
      var N = U.num(el, 'fxNew', 32), R = U.num(el, 'fxRefill', 24), G = U.num(el, 'fxGrams', 45);
      el.innerHTML = '<label>Flacons par an <b></b><input type="range" min="1" max="12"></label><div class="fx-rf" aria-hidden="true"></div><output aria-live="polite"></output>';
      var r = el.querySelector('input'), box = el.querySelector('.fx-rf'), o = el.querySelector('output');
      r.value = U.num(el, 'fxPerYear', 4);
      var go = function () {
        var n = +r.value;
        el.querySelector('label b').textContent = n;
        box.innerHTML = '';
        for (var i = 0; i < n; i++) U.make('i', i ? 'fx-r' : '', box).style.setProperty('--fx-i', i);
        o.innerHTML = '<b>' + (n - 1) * (N - R) + ' €</b> et <b>' + (n - 1) * G + ' g</b> de plastique évités (exemple)';
      };
      r.addEventListener('input', go);
      go();
    }
  });

  // Après ouverture : jusqu'à quand utiliser ce produit ?
  FX.register('pao-check', {
    setup: function (el) {
      var M = U.num(el, 'fxMonths', 12);
      el.innerHTML = '<div class="fx-pao" aria-hidden="true"><b>' + M + 'M</b></div><label>Ouvert le <input type="date"></label><output aria-live="polite"></output>';
      var i = el.querySelector('input'), o = el.querySelector('output');
      var d0 = new Date(Date.now() - 86400000 * 200);
      i.value = d0.toISOString().slice(0, 10);
      var go = function () {
        var d = new Date(i.value);
        if (isNaN(d)) return;
        var end = new Date(d); end.setMonth(end.getMonth() + M);
        var left = Math.ceil((end - Date.now()) / 86400000), q = U.clamp(1 - left / (M * 30.4), 0, 1);
        el.style.setProperty('--fx-q', q);
        el.dataset.fxLevel = left < 0 ? 'out' : left < 30 ? 'soon' : 'ok';
        o.innerHTML = left < 0 ? '<b>À remplacer</b> depuis ' + -left + ' jours' : 'Bon jusqu\'au <b>' + end.toLocaleDateString('fr-FR') + '</b>';
      };
      i.addEventListener('change', go);
      go();
    }
  });

  // Un échantillon holographique dont le reflet change avec l'angle
  FX.register('holo-swatch', {
    setup: function (el) {
      el.setAttribute('role', 'img');
      el.setAttribute('aria-label', el.dataset.fxLabel || 'Échantillon de fini holographique');
      var set = function (x, y) { el.style.setProperty('--fx-x', x); el.style.setProperty('--fx-y', y); };
      el.addEventListener('pointermove', function (e) { var r = el.getBoundingClientRect(); set(((e.clientX - r.left) / r.width).toFixed(3), ((e.clientY - r.top) / r.height).toFixed(3)); });
      el.addEventListener('pointerleave', function () { set(.5, .5); });
      set(.5, .5);
    },
    tick: function (el, dt, t) { if (U.reduced || el.matches(':hover')) return; el.style.setProperty('--fx-x', (.5 + Math.sin(t * .6) * .4).toFixed(3)); }
  });

  // Un visage par zones : chacune son conseil
  FX.register('face-zones', {
    setup: function (el) {
      var Z = [['Front', 'M30 12h40v18H30Z', 'Souvent plus brillant : un gel léger'], ['Contour des yeux', 'M24 36h52v10H24Z', 'Peau fine : une texture très douce'], ['Joues', 'M18 48h18v20H18ZM64 48h18v20H64Z', 'Plus sèches : une crème nourrissante'], ['Nez', 'M44 46h12v22H44Z', 'Zone T : nettoyer en douceur'], ['Menton', 'M38 74h24v12H38Z', 'Zone T : éviter les produits riches']];
      var s = '<svg viewBox="0 0 100 100" role="group" aria-label="Zones du visage"><ellipse class="f" cx="50" cy="50" rx="36" ry="46"/>';
      Z.forEach(function (z, i) { s += '<path tabindex="0" role="button" data-i="' + i + '" aria-label="' + z[0] + '" d="' + z[1] + '"/>'; });
      el.innerHTML = s + '</svg><output aria-live="polite">Touchez une zone</output>';
      var o = el.querySelector('output');
      var pick = function (p) { el.querySelectorAll('path').forEach(function (x) { x.classList.toggle('fx-on', x === p); }); var z = Z[p.dataset.i]; o.innerHTML = '<b>' + z[0] + '</b><br>' + z[2]; };
      el.addEventListener('click', function (e) { if (e.target.dataset.i) pick(e.target); });
      el.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.dataset.i) { e.preventDefault(); pick(e.target); } });
      el.addEventListener('mouseover', function (e) { if (e.target.dataset.i) pick(e.target); });
    }
  });

  // Un vernis qui sèche : on attend, le ventilateur tourne
  FX.register('nail-dry-timer', {
    setup: function (el) {
      el.innerHTML = '<div class="fx-nd2" aria-hidden="true"><i></i></div><label>Couches <select><option>1</option><option selected>2</option><option>3</option></select></label><button type="button">Lancer</button><b role="timer">—</b>';
      var s = el.querySelector('select'), b = el.querySelector('button'), t = el.querySelector('b'), end = 0, iv;
      var tick = function () {
        var l = Math.max(0, end - Date.now()), m = Math.ceil(l / 1000);
        t.textContent = l ? Math.floor(m / 60) + ':' + String(m % 60).padStart(2, '0') : 'Sec !';
        el.classList.toggle('fx-run', l > 0);
        if (!l) clearInterval(iv);
      };
      b.addEventListener('click', function () { end = Date.now() + (+s.value * 2 + 1) * 60000 * U.num(el, 'fxScale', 1); clearInterval(iv); iv = setInterval(tick, 500); tick(); });
      el._fxGo = function () { end = Date.now() + 6000; clearInterval(iv); iv = setInterval(tick, 500); tick(); };
    },
    trigger: function (el) { el._fxGo(); }
  });

  // Une goutte de sérum tombe de la pipette et fait une onde
  FX.register('serum-drop', {
    entrance: true,
    setup: function (el) {
      el.setAttribute('aria-hidden', el.dataset.fxLabel ? 'false' : 'true');
      if (el.dataset.fxLabel) { el.setAttribute('role', 'img'); el.setAttribute('aria-label', el.dataset.fxLabel); }
      el.innerHTML = '<i class="fx-sd3-p"></i><i class="fx-sd3-d"></i><i class="fx-sd3-w"></i><i class="fx-sd3-w"></i>';
    }
  });

  // Composer son coffret : trois échantillons, pas un de plus
  FX.register('sample-box', {
    setup: function (el) {
      var P = (el.dataset.fxItems || 'Sérum:#e8b24e|Crème:#f3e8de|Huile:#c98b45|Brume:#b8d6f0|Baume:#d48c96|Masque:#8aa58a').split('|').map(function (r) { return r.split(':'); }), max = U.num(el, 'fxMax', 3), pick = [];
      el.innerHTML = '<div class="fx-sbx" aria-hidden="true"></div><div class="fx-sbx-l"></div><output aria-live="polite"></output>';
      var box = el.querySelector('.fx-sbx'), l = el.querySelector('.fx-sbx-l'), o = el.querySelector('output');
      for (var i = 0; i < max; i++) U.make('i', '', box);
      var show = function () {
        Array.prototype.forEach.call(box.children, function (s, i) { var p = P[pick[i]]; s.style.background = p ? p[1] : ''; s.classList.toggle('fx-on', !!p); });
        l.querySelectorAll('button').forEach(function (b, i) { var on = pick.indexOf(i) >= 0; b.setAttribute('aria-pressed', on); b.disabled = !on && pick.length >= max; });
        o.textContent = pick.length === max ? 'Coffret complet' : (max - pick.length) + ' à choisir';
      };
      P.forEach(function (p, i) {
        var b = U.make('button', '', l);
        b.type = 'button'; b.textContent = p[0];
        b.addEventListener('click', function () { var k = pick.indexOf(i); if (k >= 0) pick.splice(k, 1); else pick.push(i); show(); });
      });
      show();
    }
  });

  // Un poudrier qui s'ouvre sur son miroir et son message
  FX.register('compact-open', {
    entrance: true,
    setup: function (el) {
      var t = el.innerHTML;
      el.innerHTML = '<div class="fx-co2"><i class="fx-co2-l"><span>' + t + '</span></i><i class="fx-co2-b"></i></div>';
    }
  });

  // Une roue des familles de parfums : choisir celle qu'on aime
  FX.register('scent-wheel', {
    setup: function (el) {
      var F = (el.dataset.fxItems || 'Hespéridé:#f2d23c:Citron, bergamote|Floral:#e88aa0:Rose, jasmin|Boisé:#8c6239:Cèdre, santal|Oriental:#b4472c:Ambre, vanille|Aromatique:#8aa58a:Lavande, romarin|Fruité:#e6604a:Pêche, cassis').split('|').map(function (r) { return r.split(':'); }), n = F.length, s = '<svg viewBox="-50 -50 100 100" role="radiogroup" aria-label="Familles olfactives">';
      F.forEach(function (f, i) {
        var a = i / n * 6.283 - 1.571, b = (i + 1) / n * 6.283 - 1.571;
        s += '<path tabindex="0" role="radio" aria-checked="false" aria-label="' + f[0] + '" data-i="' + i + '" fill="' + f[1] + '" d="M0 0L' + (46 * Math.cos(a)).toFixed(1) + ' ' + (46 * Math.sin(a)).toFixed(1) + 'A46 46 0 0 1 ' + (46 * Math.cos(b)).toFixed(1) + ' ' + (46 * Math.sin(b)).toFixed(1) + 'Z" style="--fx-a:' + ((i + .5) / n * 360 - 90) + 'deg"/>';
      });
      el.innerHTML = s + '<circle r="14"/></svg><output aria-live="polite">Choisissez une famille</output>';
      var o = el.querySelector('output');
      var pick = function (p) { el.querySelectorAll('path').forEach(function (x) { x.setAttribute('aria-checked', x === p); }); var f = F[p.dataset.i]; o.innerHTML = '<b>' + f[0] + '</b> : ' + f[2]; };
      el.addEventListener('click', function (e) { if (e.target.dataset.i) pick(e.target); });
      el.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.dataset.i) { e.preventDefault(); pick(e.target); } });
    }
  });
})(window.FX);
