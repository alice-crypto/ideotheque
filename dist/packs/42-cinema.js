/* Pack 42 — Cinéma */
(function (FX) {
  'use strict';
  var U = FX.util;

  // Les séances du jour : les passées s'éteignent, la prochaine ressort
  FX.register('showtimes', {
    setup: function (el) {
      var S = (el.dataset.fxItems || '11:00:VF|13:45:VOST|16:20:VF|18:30:VOST|20:45:VF|22:30:VOST').split('|').map(function (r) { var p = r.split(':'); return [+p[0] * 60 + +p[1], p[0] + ':' + p[1], p[2]]; }), now = new Date(), m = now.getHours() * 60 + now.getMinutes(), f = U.make('div', 'fx-st3-f', el), box = U.make('div', 'fx-st3', el), o = U.make('output', '', el), v = 'Toutes';
      o.setAttribute('aria-live', 'polite');
      var draw = function () {
        box.innerHTML = '';
        var next = null;
        S.forEach(function (s) {
          if (v !== 'Toutes' && s[2] !== v) return;
          var b = U.make('button', s[0] < m ? 'fx-past' : '', box);
          b.type = 'button'; b.innerHTML = s[1] + '<small>' + s[2] + '</small>'; b.disabled = s[0] < m;
          if (s[0] >= m && !next) { next = s; b.classList.add('fx-next'); }
        });
        o.textContent = next ? 'Prochaine séance à ' + next[1] + ' en ' + next[2] : 'Plus de séance aujourd\'hui';
      };
      ['Toutes', 'VF', 'VOST'].forEach(function (k) { var b = U.make('button', '', f); b.type = 'button'; b.textContent = k; b.setAttribute('aria-pressed', k === v); b.addEventListener('click', function () { v = k; f.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); draw(); }); });
      draw();
    }
  });

  // Un clap de tournage : chaque clap compte une prise
  FX.register('clapperboard', {
    setup: function (el) {
      var sc = U.num(el, 'fxScene', 12), tk = 0;
      el.innerHTML = '<button type="button" class="fx-cb5" aria-label="Clap"><i class="t"></i><span><b>' + (el.dataset.fxTitle || 'Les Rives') + '</b><em>Plan <u class="s">' + sc + '</u></em><em>Prise <u class="k">0</u></em></span></button><button type="button" class="fx-cb5-n">Plan suivant</button><output aria-live="polite"></output>';
      var b = el.querySelector('.fx-cb5'), o = el.querySelector('output');
      var clap = function () { tk++; el.querySelector('.k').textContent = tk; b.classList.remove('fx-go'); void b.offsetWidth; b.classList.add('fx-go'); o.textContent = 'Plan ' + sc + ', prise ' + tk; };
      b.addEventListener('click', clap);
      el.querySelector('.fx-cb5-n').addEventListener('click', function () { sc++; tk = 0; el.querySelector('.s').textContent = sc; el.querySelector('.k').textContent = 0; o.textContent = 'Plan ' + sc; });
      el._fxClap = clap;
    },
    trigger: function (el) { el._fxClap(); }
  });

  // Un bouton de bande-annonce dont l'anneau suit la lecture
  FX.register('trailer-button', {
    setup: function (el) {
      var d = U.num(el, 'fxSeconds', 12), p = 0, on = false, iv;
      el.innerHTML = '<button type="button" aria-pressed="false" aria-label="Lire la bande-annonce"><svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="27"/><circle class="p" cx="30" cy="30" r="27" pathLength="1"/><path class="i" d="M25 20 41 30 25 40Z"/></svg></button><span>' + (el.dataset.fxLabel || 'Bande-annonce') + ' · ' + Math.floor(d / 60) + ':' + String(d % 60).padStart(2, '0') + '</span>';
      var b = el.querySelector('button'), ic = el.querySelector('.i');
      b.addEventListener('click', function () {
        on = !on;
        b.setAttribute('aria-pressed', on); b.setAttribute('aria-label', on ? 'Mettre en pause' : 'Lire la bande-annonce');
        ic.setAttribute('d', on ? 'M23 20h5v20h-5ZM32 20h5v20h-5Z' : 'M25 20 41 30 25 40Z');
        clearInterval(iv);
        if (on) iv = setInterval(function () { p = Math.min(1, p + .1 / d); el.style.setProperty('--fx-q', p); if (p >= 1) { p = 0; b.click(); } }, 100);
      });
    }
  });

  // La limite d'âge d'un film, avec ce qu'il faut savoir
  FX.register('age-rating', {
    setup: function (el) {
      var a = el.dataset.fxAge || '12', W = (el.dataset.fxItems || 'Violence|Langage grossier').split('|'), C = { TP: '#2eaf63', '10': '#7ab934', '12': '#e8b11f', '16': '#e8752c', '18': '#d0261c' };
      el.innerHTML = '<b style="--fx-c:' + (C[a] || '#888') + '">' + (a === 'TP' ? 'Tous publics' : '−' + a) + '</b><ul>' + W.map(function (w, i) { return '<li style="--fx-i:' + i + '">' + w + '</li>'; }).join('') + '</ul><small>Exemple fictif</small>';
      el.setAttribute('aria-label', (a === 'TP' ? 'Tous publics' : 'Déconseillé aux moins de ' + a + ' ans') + ', ' + W.join(', '));
      el.setAttribute('role', 'group');
    }
  });

  // Un générique de fin qui défile avec la page
  FX.register('credits-roll', {
    setup: function (el) {
      var R = (el.dataset.fxItems || 'Réalisation:Camille Roy|Scénario:Noa Petit|Image:Sam Lefort|Musique:Rives|Montage:Inès Faure|Production:Atelier fictif').split('|').map(function (r) { return r.split(':'); }), inner = U.make('dl', 'fx-cr4', el);
      R.forEach(function (r) { var d = U.make('div', '', inner); d.innerHTML = '<dt>' + r[0] + '</dt><dd>' + r[1] + '</dd>'; });
      U.make('p', 'fx-cr4-e', inner).textContent = el.dataset.fxEnd || 'Fin';
    },
    scroll: function (el, info) { el.style.setProperty('--fx-q', info.pass.toFixed(3)); }
  });

  // Deux bandes noires qui s'écartent sur l'image, comme au cinéma
  FX.register('letterbox-reveal', {
    entrance: true,
    setup: function (el) {
      ['t', 'b'].forEach(function (c) { var i = U.make('i', 'fx-lb2 ' + c, el); i.setAttribute('aria-hidden', 'true'); });
      U.ensurePositioned(el);
    }
  });

  // Le faisceau d'un projecteur, avec sa poussière qui danse
  FX.register('projector-beam', {
    setup: function (el) {
      var box = U.make('div', 'fx-pb2', el);
      box.setAttribute('aria-hidden', 'true');
      for (var i = 0; i < 26; i++) {
        var d = U.make('i', '', box);
        d.style.left = U.rand(10, 95) + '%'; d.style.top = U.rand(20, 80) + '%';
        d.style.setProperty('--fx-t', U.rand(6, 14).toFixed(1) + 's');
        d.style.setProperty('--fx-d', -U.rand(0, 14).toFixed(1) + 's');
        d.style.setProperty('--fx-x', U.rand(-20, 20).toFixed(0) + 'px');
      }
    }
  });

  // L'amorce d'un film : 5, 4, 3, 2, 1, puis le contenu
  FX.register('film-leader', {
    entrance: true,
    setup: function (el) {
      var t = el.innerHTML;
      el.innerHTML = '<div class="fx-fl2" aria-hidden="true"><i></i><b>5</b></div><div class="fx-fl2-c">' + t + '</div>';
    },
    enter: function (el) {
      var b = el.querySelector('b'), n = 5, s = el.querySelector('.fx-fl2');
      el.classList.remove('fx-done');
      if (U.reduced) { el.classList.add('fx-done'); return; }
      b.textContent = n; s.classList.remove('fx-go'); void s.offsetWidth; s.classList.add('fx-go');
      clearInterval(el._fxIv);
      el._fxIv = setInterval(function () { n--; if (!n) { clearInterval(el._fxIv); el.classList.add('fx-done'); return; } b.textContent = n; s.classList.remove('fx-go'); void s.offsetWidth; s.classList.add('fx-go'); }, 520);
    }
  });

  // Un cornet de pop-corn qui se remplit à chaque clic
  FX.register('popcorn-pop', {
    setup: function (el) {
      var n = 0;
      el.innerHTML = '<div class="fx-pc4" aria-hidden="true"><div class="fx-pc4-in"></div><i class="cup"></i></div><button type="button">Faire éclater</button><output aria-live="polite">0 grain</output>';
      var box = el.querySelector('.fx-pc4-in'), o = el.querySelector('output');
      el._fxPop = function () {
        for (var i = 0; i < 4; i++) {
          var g = U.make('i', '', box);
          g.style.setProperty('--fx-x', U.rand(-40, 40).toFixed(0) + 'px');
          g.style.setProperty('--fx-y', U.rand(-70, -40).toFixed(0) + 'px');
          g.style.setProperty('--fx-e', U.rand(-22, 22).toFixed(0) + 'px');
          g.style.setProperty('--fx-f', Math.max(-30, -n * .5 - U.rand(0, 8)).toFixed(0) + 'px');
          n++;
        }
        while (box.children.length > 60) box.firstChild.remove();
        o.textContent = n + ' grains';
      };
      el.querySelector('button').addEventListener('click', el._fxPop);
    },
    trigger: function (el) { el._fxPop(); }
  });

  // Régler ses sous-titres : taille, fond, position
  FX.register('subtitle-size', {
    setup: function (el) {
      el.innerHTML = '<div class="fx-ss4"><img alt="" src="' + (el.dataset.fxImage || 'assets/city.svg') + '"><p>' + (el.dataset.fxText || 'Tu as vu la lumière, là-bas ?') + '</p></div><div class="fx-ss4-c"><label>Taille <input type="range" min="10" max="22" value="14"></label><label><input type="checkbox" checked> Fond</label><label><input class="top" type="checkbox"> En haut</label></div>';
      var box = el.querySelector('.fx-ss4'), I = el.querySelectorAll('input');
      var go = function () { box.style.setProperty('--fx-s', I[0].value + 'px'); box.classList.toggle('fx-bg', I[1].checked); box.classList.toggle('fx-top', I[2].checked); };
      el.addEventListener('input', go); el.addEventListener('change', go);
      go();
    }
  });

  // Passer d'un format d'image à l'autre : 4:3, 16:9, scope
  FX.register('aspect-ratio-switch', {
    setup: function (el) {
      var F = [['4:3', 1.333, 'Télévision d\'autrefois'], ['16:9', 1.778, 'Écran large'], ['1,85', 1.85, 'Cinéma courant'], ['2,39', 2.39, 'Cinémascope']];
      el.innerHTML = '<div class="fx-ar"><div class="fx-ar-f"><img alt="" src="' + (el.dataset.fxImage || 'assets/dune.svg') + '"></div></div><div class="fx-ar-b" role="radiogroup" aria-label="Format"></div><output aria-live="polite"></output>';
      var f = el.querySelector('.fx-ar-f'), g = el.querySelector('.fx-ar-b'), o = el.querySelector('output');
      F.forEach(function (x, i) {
        var b = U.make('button', '', g);
        b.type = 'button'; b.setAttribute('role', 'radio'); b.textContent = x[0];
        b.addEventListener('click', function () { g.querySelectorAll('button').forEach(function (y) { y.setAttribute('aria-checked', y === b); }); f.style.setProperty('--fx-r', x[1]); o.textContent = x[0] + ' · ' + x[2]; });
        if (i === 1) b.click();
      });
    }
  });

  // Un film découpé en séquences, à parcourir
  FX.register('scene-timeline', {
    setup: function (el) {
      var S = (el.dataset.fxItems || 'Ouverture:6:Le port au matin|Rencontre:18:Deux inconnus sur le quai|Tempête:24:La nuit où tout bascule|Retour:31:La ville a changé|Final:9:Le phare s\'allume').split('|').map(function (r) { return r.split(':'); }), tot = S.reduce(function (a, b) { return a + +b[1]; }, 0), bar = U.make('div', 'fx-stl', el), o = U.make('output', '', el);
      o.setAttribute('aria-live', 'polite');
      var t = 0;
      S.forEach(function (s, i) {
        var b = U.make('button', '', bar), at = t;
        t += +s[1];
        b.type = 'button'; b.style.flex = s[1] + ' 1 0'; b.style.setProperty('--fx-h', i * 47 % 360); b.setAttribute('aria-label', s[0] + ', ' + s[1] + ' minutes');
        var say = function () { bar.querySelectorAll('button').forEach(function (x) { x.classList.toggle('fx-on', x === b); }); o.innerHTML = '<b>' + s[0] + '</b> · ' + at + '′ à ' + (at + +s[1]) + '′<br>' + s[2]; };
        b.addEventListener('mouseenter', say); b.addEventListener('focus', say); b.addEventListener('click', say);
      });
      o.textContent = S.length + ' séquences, ' + tot + ' minutes';
    }
  });

  // Un passage qui dévoile l'intrigue, masqué jusqu'au clic
  FX.register('spoiler-reveal', {
    setup: function (el) {
      var t = el.innerHTML;
      el.innerHTML = '<span class="fx-sp4" aria-hidden="true">' + t + '</span><button type="button">' + (el.dataset.fxLabel || 'Révèle l\'intrigue : afficher') + '</button>';
      var b = el.querySelector('button'), s = el.querySelector('.fx-sp4');
      b.addEventListener('click', function () { el.classList.add('fx-shown'); s.removeAttribute('aria-hidden'); b.remove(); s.tabIndex = -1; s.focus(); });
    }
  });

  // Mélanger les genres pour trouver son film du soir
  FX.register('genre-blend', {
    setup: function (el) {
      var G = [['Comédie', '#f2c81f'], ['Suspense', '#2d4f8b'], ['Romance', '#e15d7a']], F = [['Le Quai des rires', [.7, .1, .2]], ['Nuit blanche', [.1, .8, .1]], ['Deux saisons', [.2, .1, .7]], ['Fausse piste', [.45, .45, .1]], ['Le Bal des voisins', [.45, .1, .45]]];
      el.innerHTML = G.map(function (g, i) { return '<label>' + g[0] + '<input type="range" min="0" max="10" value="' + [6, 3, 4][i] + '"></label>'; }).join('') + '<div class="fx-gb" aria-hidden="true"></div><output aria-live="polite"></output>';
      var I = el.querySelectorAll('input'), bar = el.querySelector('.fx-gb'), o = el.querySelector('output');
      G.forEach(function (g) { U.make('i', '', bar).style.background = g[1]; });
      var go = function () {
        var v = Array.prototype.map.call(I, function (i) { return +i.value; }), t = v.reduce(function (a, b) { return a + b; }, 0) || 1, q = v.map(function (x) { return x / t; }), best = F[0], bd = 9;
        Array.prototype.forEach.call(bar.children, function (b, i) { b.style.flexGrow = q[i] + .001; });
        F.forEach(function (f) { var d = f[1].reduce(function (a, x, i) { return a + Math.abs(x - q[i]); }, 0); if (d < bd) { bd = d; best = f; } });
        o.innerHTML = 'Ce soir : <b>' + best[0] + '</b> (film fictif)';
      };
      el.addEventListener('input', go);
      go();
    }
  });

  // Les entrées de la semaine, avec l'évolution de chaque film
  FX.register('box-office-bars', {
    entrance: true,
    setup: function (el) {
      var F = (el.dataset.fxItems || 'Nuit blanche:412:390|Le Quai des rires:305:420|Deux saisons:188:160|Fausse piste:142:0|Le Bal des voisins:96:130').split('|').map(function (r) { var p = r.split(':'); return [p[0], +p[1], +p[2]]; }).sort(function (a, b) { return b[1] - a[1]; }), max = F[0][1], ol = U.make('ol', '', el);
      F.forEach(function (f, i) {
        var li = U.make('li', '', ol), ev = f[2] ? Math.round((f[1] / f[2] - 1) * 100) : null;
        li.style.setProperty('--fx-q', f[1] / max); li.style.setProperty('--fx-i', i);
        li.innerHTML = '<span>' + f[0] + '</span><i></i><b>' + f[1] + ' k</b><small class="' + (ev === null ? 'n' : ev >= 0 ? 'u' : 'd') + '">' + (ev === null ? 'nouveau' : (ev > 0 ? '+' : '') + ev + ' %') + '</small>';
      });
      U.make('p', '', el).textContent = 'Entrées fictives, en milliers';
    }
  });

  // Une planche de storyboard qui se dessine case par case
  FX.register('storyboard-panels', {
    entrance: true,
    setup: function (el) {
      var P = (el.dataset.fxItems || 'Plan large : le port|Gros plan : une main sur la rambarde|Contrechamp : le phare|Travelling : elle part').split('|'), box = U.make('ol', 'fx-sbp', el);
      P.forEach(function (p, i) {
        var li = U.make('li', '', box);
        li.style.setProperty('--fx-i', i);
        li.innerHTML = '<i aria-hidden="true"><u class="s' + (i % 4) + '"></u></i><span>' + (i + 1) + '. ' + p + '</span>';
      });
    }
  });

  // Une bascule de point : le net passe du premier plan à l'arrière-plan
  FX.register('focus-pull', {
    setup: function (el) {
      var t = el.dataset.fxFront || 'Premier plan', b = el.dataset.fxBack || 'Arrière-plan';
      el.innerHTML = '<div class="fx-fp2" aria-hidden="true"><img alt="" class="bg" src="' + (el.dataset.fxImage || 'assets/city.svg') + '"><i class="fg"></i></div><button type="button" aria-pressed="false">Point sur : ' + t + '</button>';
      var btn = el.querySelector('button');
      var set = function (back) { el.classList.toggle('fx-back', back); btn.setAttribute('aria-pressed', back); btn.textContent = 'Point sur : ' + (back ? b : t); };
      btn.addEventListener('click', function () { set(!el.classList.contains('fx-back')); });
      el.querySelector('.fx-fp2').addEventListener('pointerenter', function () { set(true); });
      el.querySelector('.fx-fp2').addEventListener('pointerleave', function () { set(false); });
    }
  });

  // Le travelling compensé : le fond s'éloigne pendant que le sujet reste
  FX.register('dolly-zoom', {
    setup: function (el) {
      el.setAttribute('aria-hidden', 'true');
      el.innerHTML = '<div class="fx-dz"><i class="bg"></i><i class="s"></i></div>';
    },
    scroll: function (el, info) { el.style.setProperty('--fx-q', info.pass.toFixed(3)); }
  });

  // Choisir un étalonnage de couleur et le comparer à l'original
  FX.register('color-grade', {
    setup: function (el) {
      var G = { Original: 'none', Chaud: 'sepia(.35) saturate(1.3) hue-rotate(-8deg)', Froid: 'saturate(.85) hue-rotate(15deg) brightness(1.03)', 'Bleu nuit': 'saturate(.6) hue-rotate(35deg) brightness(.85) contrast(1.15)', 'Noir et blanc': 'grayscale(1) contrast(1.2)' };
      el.innerHTML = '<div class="fx-cg2"><img alt="" src="' + (el.dataset.fxImage || 'assets/bloom.svg') + '"></div><div class="fx-cg2-b" role="radiogroup" aria-label="Étalonnage"></div>';
      var img = el.querySelector('img'), g = el.querySelector('.fx-cg2-b');
      Object.keys(G).forEach(function (k, i) {
        var b = U.make('button', '', g);
        b.type = 'button'; b.setAttribute('role', 'radio'); b.textContent = k;
        b.addEventListener('click', function () { g.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-checked', x === b); }); img.style.filter = G[k]; });
        if (i === 1) b.click();
      });
      img.addEventListener('pointerdown', function () { img.dataset.f = img.style.filter; img.style.filter = 'none'; });
      img.addEventListener('pointerup', function () { img.style.filter = img.dataset.f || ''; });
      img.addEventListener('pointerleave', function () { if (img.dataset.f !== undefined) img.style.filter = img.dataset.f; });
    }
  });

  // Un compteur de code temporel, image par image
  FX.register('timecode', {
    setup: function (el) {
      var fps = U.num(el, 'fxFps', 24), on = true;
      el._fxF = 0; el._fxA = 0;
      el.innerHTML = '<b role="timer" aria-label="Code temporel"></b><div><button type="button">Pause</button><small>' + fps + ' i/s</small></div>';
      var b = el.querySelector('b'), btn = el.querySelector('button');
      el._fxDraw = function () { var f = el._fxF, s = Math.floor(f / fps), p = function (n) { return String(n).padStart(2, '0'); }; b.textContent = p(Math.floor(s / 3600)) + ':' + p(Math.floor(s / 60) % 60) + ':' + p(s % 60) + ':' + p(f % fps); };
      btn.addEventListener('click', function () { on = !on; btn.textContent = on ? 'Pause' : 'Lecture'; el._fxOn = on; });
      el._fxOn = true;
      el._fxDraw();
    },
    tick: function (el, dt) { if (!el._fxOn) return; el._fxA += dt * U.num(el, 'fxFps', 24); var n = Math.floor(el._fxA); if (n) { el._fxF += n; el._fxA -= n; el._fxDraw(); } }
  });

  // Un texte brut mis en forme de scénario
  FX.register('screenplay-format', {
    entrance: true,
    setup: function (el) {
      var L = (el.dataset.fxText || 'EXT. PORT - NUIT|La pluie tombe sur les quais.|NOA|(bas)|Tu entends ? Le phare.|CAMILLE|Il ne s\'allume plus depuis des années.').split('|'), h = '';
      L.forEach(function (l, i) {
        var c = /^(INT|EXT)\./.test(l) ? 'sh' : /^[A-ZÀ-Ü ]+$/.test(l) && l.length < 24 ? 'ch' : /^\(.*\)$/.test(l) ? 'pa' : i && /^[A-ZÀ-Ü ]+$/.test(L[i - 1]) || (i > 1 && /^\(/.test(L[i - 1])) ? 'di' : 'ac';
        h += '<p class="' + c + '" style="--fx-i:' + i + '">' + l + '</p>';
      });
      el.innerHTML = h;
    }
  });

  // Ajouter un film à sa liste : l'affiche file vers le compteur
  FX.register('watchlist-add', {
    setup: function (el) {
      var n = U.num(el, 'fxCount', 7), on = false;
      el.innerHTML = '<div class="fx-wl3"><img alt="" src="' + (el.dataset.fxImage || 'assets/wave.svg') + '"><button type="button" aria-pressed="false">+ Ma liste</button></div><span class="fx-wl3-c" aria-live="polite"></span>';
      var b = el.querySelector('button'), c = el.querySelector('.fx-wl3-c'), img = el.querySelector('img');
      var show = function () { c.textContent = 'À voir : ' + n; };
      b.addEventListener('click', function () {
        on = !on; n += on ? 1 : -1;
        b.setAttribute('aria-pressed', on); b.textContent = on ? '✓ Dans ma liste' : '+ Ma liste';
        if (on && !U.reduced) { var g = img.cloneNode(); g.className = 'fx-wl3-g'; el.appendChild(g); setTimeout(function () { g.remove(); }, 700); }
        c.classList.remove('fx-go'); void c.offsetWidth; c.classList.add('fx-go');
        show();
      });
      show();
    }
  });

  // Avancer image par image dans une courte séquence
  FX.register('frame-step', {
    setup: function (el) {
      var n = U.num(el, 'fxFrames', 12), fps = U.num(el, 'fxFps', 12), k = 0;
      el.innerHTML = '<div class="fx-fs3" aria-hidden="true"><i></i></div><div class="fx-fs3-b"><button type="button" aria-label="Image précédente">◀</button><output aria-live="polite"></output><button type="button" aria-label="Image suivante">▶</button></div>';
      var ball = el.querySelector('.fx-fs3 i'), o = el.querySelector('output'), B = el.querySelectorAll('button');
      var show = function () {
        var t = k / (n - 1), y = Math.abs(Math.sin(t * Math.PI * 2));
        ball.style.left = 6 + t * 80 + '%'; ball.style.bottom = 6 + y * 60 + '%';
        ball.style.transform = 'scale(' + (1 + (1 - y) * .2) + ',' + (1 - (1 - y) * .2) + ')';
        o.textContent = 'Image ' + (k + 1) + ' / ' + n + ' · ' + (k / fps).toFixed(2).replace('.', ',') + ' s';
      };
      B[0].addEventListener('click', function () { k = (k + n - 1) % n; show(); });
      B[1].addEventListener('click', function () { k = (k + 1) % n; show(); });
      show();
    }
  });

  // La distribution d'un film : chaque carte se retourne sur son rôle
  FX.register('cast-cards', {
    setup: function (el) {
      var C = (el.dataset.fxItems || 'Camille Roy:Noa, la gardienne|Sam Lefort:Le capitaine|Inès Faure:Lise, la sœur').split('|').map(function (r) { return r.split(':'); }), box = U.make('div', 'fx-cc3', el);
      C.forEach(function (c, i) {
        var b = U.make('button', '', box), h = 0;
        for (var k = 0; k < c[0].length; k++) h = (h * 31 + c[0].charCodeAt(k)) % 360;
        b.type = 'button'; b.setAttribute('aria-pressed', 'false'); b.setAttribute('aria-label', c[0] + ', joue ' + c[1]);
        b.style.setProperty('--fx-h', h);
        b.innerHTML = '<span class="f"><b>' + c[0].split(' ').map(function (s) { return s[0]; }).join('') + '</b>' + c[0] + '</span><span class="k">' + c[1] + '</span>';
        b.addEventListener('click', function () { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); });
      });
    }
  });
})(window.FX);
