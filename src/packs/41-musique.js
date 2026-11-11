/* Pack 41 — Musique */
(function (FX) {
  'use strict';
  var U = FX.util;

  // Un vinyle qui démarre et s'arrête comme une vraie platine
  FX.register('vinyl-spin', {
    setup: function (el) {
      el.innerHTML = '<div class="fx-vs" aria-hidden="true"><i class="d"><u></u></i><i class="a"></i></div><button type="button" aria-pressed="false">Lecture</button>';
      var b = el.querySelector('button');
      el._fxA = 0; el._fxV = 0; el._fxOn = false;
      b.addEventListener('click', function () { el._fxOn = !el._fxOn; b.setAttribute('aria-pressed', el._fxOn); b.textContent = el._fxOn ? 'Pause' : 'Lecture'; el.classList.toggle('fx-on', el._fxOn); });
    },
    tick: function (el, dt) {
      var target = el._fxOn ? 200 : 0;
      el._fxV += (target - el._fxV) * Math.min(1, dt * 2.2);
      el._fxA = (el._fxA + el._fxV * dt) % 360;
      el.style.setProperty('--fx-a', el._fxA.toFixed(1) + 'deg');
    },
    trigger: function (el) { el.querySelector('button').click(); }
  });

  // Un petit clavier de piano qui joue vraiment ses notes
  FX.register('piano-keys', {
    setup: function (el) {
      var N = ['Do', 'Ré', 'Mi', 'Fa', 'Sol', 'La', 'Si', 'Do'], F = [261.6, 293.7, 329.6, 349.2, 392, 440, 493.9, 523.3], S = [[0, 277.2, 'Do♯'], [1, 311.1, 'Ré♯'], [3, 370, 'Fa♯'], [4, 415.3, 'Sol♯'], [5, 466.2, 'La♯']], ctx = null;
      var box = U.make('div', 'fx-pk3', el), o = U.make('output', '', el);
      o.setAttribute('aria-live', 'polite');
      var play = function (f, n, b) {
        try {
          ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
          var os = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime;
          os.type = 'triangle'; os.frequency.value = f;
          g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.25, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + 1.1);
          os.connect(g); g.connect(ctx.destination); os.start(t); os.stop(t + 1.2);
        } catch (err) {}
        o.textContent = n;
        b.classList.remove('fx-down'); void b.offsetWidth; b.classList.add('fx-down');
      };
      N.forEach(function (n, i) { var b = U.make('button', 'w', box); b.type = 'button'; b.setAttribute('aria-label', n); b.addEventListener('pointerdown', function () { play(F[i], n, b); }); b.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); play(F[i], n, b); } }); });
      S.forEach(function (s) { var b = U.make('button', 'k', box); b.type = 'button'; b.setAttribute('aria-label', s[2]); b.style.left = (s[0] + 1) / N.length * 100 + '%'; b.addEventListener('pointerdown', function () { play(s[1], s[2], b); }); b.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); play(s[1], s[2], b); } }); });
    }
  });

  // Quatre pads de batterie, synthétisés à la volée
  FX.register('drum-pad', {
    setup: function (el) {
      var P = [['Grosse caisse', 'q'], ['Caisse claire', 's'], ['Charleston', 'd'], ['Claquement', 'f']], ctx = null, box = U.make('div', 'fx-dp2', el);
      var noise = function (t, d, hp) { var n = ctx.sampleRate * d, b = ctx.createBuffer(1, n, ctx.sampleRate), a = b.getChannelData(0); for (var i = 0; i < n; i++) a[i] = Math.random() * 2 - 1; var s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = b; f.type = 'highpass'; f.frequency.value = hp; g.gain.setValueAtTime(.4, t); g.gain.exponentialRampToValueAtTime(.001, t + d); s.connect(f); f.connect(g); g.connect(ctx.destination); s.start(t); };
      var hit = function (k) {
        try {
          ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
          var t = ctx.currentTime;
          if (k === 0) { var o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(40, t + .3); g.gain.setValueAtTime(.8, t); g.gain.exponentialRampToValueAtTime(.001, t + .35); o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + .4); }
          if (k === 1) noise(t, .18, 1200);
          if (k === 2) noise(t, .05, 7000);
          if (k === 3) { noise(t, .1, 1800); noise(t + .02, .08, 1800); }
        } catch (err) {}
        var b = box.children[k];
        b.classList.remove('fx-hit'); void b.offsetWidth; b.classList.add('fx-hit');
      };
      P.forEach(function (p, i) { var b = U.make('button', '', box); b.type = 'button'; b.innerHTML = p[0] + '<small>' + p[1].toUpperCase() + '</small>'; b.addEventListener('pointerdown', function () { hit(i); }); b.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); hit(i); } }); });
      el.tabIndex = -1;
      el.addEventListener('keydown', function (e) { var k = P.map(function (p) { return p[1]; }).indexOf(e.key.toLowerCase()); if (k >= 0 && e.target === el) hit(k); });
    }
  });

  // Un égaliseur à cinq bandes, avec sa courbe
  FX.register('eq-sliders', {
    setup: function (el) {
      var B = ['60', '250', '1k', '4k', '12k'];
      el.innerHTML = '<svg viewBox="0 0 100 50" preserveAspectRatio="none" aria-hidden="true"><line x1="0" y1="25" x2="100" y2="25"/><path/></svg><div class="fx-eq">' + B.map(function (b) { return '<label><input type="range" min="-12" max="12" value="0" orient="vertical" aria-label="' + b + ' Hz"><span>' + b + '</span></label>'; }).join('') + '</div><output aria-live="polite"></output>';
      var I = el.querySelectorAll('input'), p = el.querySelector('path'), o = el.querySelector('output');
      [4, 2, 0, 1, 3].forEach(function (v, i) { I[i].value = v; });
      var go = function () {
        var V = Array.prototype.map.call(I, function (i) { return +i.value; }), X = function (i) { return 10 + i * 20; }, Y = function (v) { return 25 - v * 1.8; }, d = 'M0 ' + Y(V[0]);
        V.forEach(function (v, i) { var x = X(i), px = i ? X(i - 1) : 0; d += 'C' + (px + 10) + ' ' + Y(i ? V[i - 1] : v) + ' ' + (x - 10) + ' ' + Y(v) + ' ' + x + ' ' + Y(v); });
        d += 'L100 ' + Y(V[4]);
        p.setAttribute('d', d);
        var bass = V[0] + V[1], tre = V[3] + V[4];
        o.textContent = bass > tre + 4 ? 'Profil chaud, basses en avant' : tre > bass + 4 ? 'Profil brillant, aigus en avant' : 'Profil équilibré';
      };
      el.addEventListener('input', go);
      go();
    }
  });

  // Un accordeur : la note la plus proche et l'écart, en cents
  FX.register('tuner-needle', {
    setup: function (el) {
      var N = ['Do', 'Do♯', 'Ré', 'Ré♯', 'Mi', 'Fa', 'Fa♯', 'Sol', 'Sol♯', 'La', 'La♯', 'Si'];
      el.innerHTML = '<div class="fx-tn" aria-hidden="true"><i></i><b></b></div><label>Fréquence <em></em><input type="range" min="70" max="500" step=".5"></label><output aria-live="polite"></output>';
      var r = el.querySelector('input'), o = el.querySelector('output'), big = el.querySelector('.fx-tn b');
      r.value = U.num(el, 'fxHz', 108);
      var go = function () {
        var f = +r.value, m = 69 + 12 * Math.log2(f / 440), n = Math.round(m), c = Math.round((m - n) * 100), name = N[(n % 12 + 12) % 12], oct = Math.floor(n / 12) - 1;
        el.querySelector('label em').textContent = f + ' Hz';
        el.style.setProperty('--fx-a', U.clamp(c, -50, 50) * 1.4 + 'deg');
        el.classList.toggle('fx-ok', Math.abs(c) <= 5);
        big.textContent = name;
        o.textContent = name + oct + ' · ' + (Math.abs(c) <= 5 ? 'juste' : (c > 0 ? '+' : '') + c + ' cents, ' + (c > 0 ? 'trop haut' : 'trop bas'));
      };
      r.addEventListener('input', go);
      go();
    }
  });

  // Un diagramme d'accord de guitare qui change à la demande
  FX.register('chord-diagram', {
    setup: function (el) {
      var C = { Do: 'x32010', Ré: 'xx0232', Mi: '022100', Sol: '320003', La: 'x02220', 'La m': 'x02210', 'Mi m': '022000' };
      el.innerHTML = '<div class="fx-cd" role="radiogroup" aria-label="Accord"></div><svg viewBox="0 0 70 84" role="img"></svg>';
      var g = el.querySelector('.fx-cd'), s = el.querySelector('svg');
      var draw = function (k) {
        var f = C[k].split(''), h = '<rect x="8" y="12" width="54" height="2" class="n"/>';
        for (var i = 0; i < 6; i++) h += '<line x1="' + (8 + i * 10.8) + '" y1="12" x2="' + (8 + i * 10.8) + '" y2="80"/>';
        for (var j = 1; j <= 4; j++) h += '<line x1="8" y1="' + (12 + j * 17) + '" x2="62" y2="' + (12 + j * 17) + '"/>';
        f.forEach(function (v, i) { var x = 8 + i * 10.8; if (v === 'x') h += '<text x="' + x + '" y="9">×</text>'; else if (v === '0') h += '<circle class="o" cx="' + x + '" cy="6" r="3"/>'; else h += '<circle class="d" cx="' + x + '" cy="' + (12 + (+v - .5) * 17) + '" r="4.5" style="--fx-i:' + i + '"/>'; });
        s.innerHTML = h;
        s.setAttribute('aria-label', 'Accord de ' + k + ', cases ' + f.join(' '));
        g.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-checked', b.textContent === k); });
      };
      Object.keys(C).forEach(function (k) { var b = U.make('button', '', g); b.type = 'button'; b.setAttribute('role', 'radio'); b.textContent = k; b.addEventListener('click', function () { draw(k); }); });
      draw(el.dataset.fxChord || 'Sol');
    }
  });

  // Une setlist qu'on réordonne, avec sa durée et l'heure de fin
  FX.register('setlist-duration', {
    setup: function (el) {
      var S = (el.dataset.fxItems || 'Ouverture:3:40|Les quais:4:15|Nuit d\'été:5:02|Le pont:3:28|Rappel:6:10').split('|').map(function (r) { var p = r.split(':'); return [p[0], +p[1] * 60 + +p[2]]; }), start = el.dataset.fxStart || '21:00';
      var ol = U.make('ol', '', el), o = U.make('output', '', el);
      o.setAttribute('aria-live', 'polite');
      var f = function (s) { return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
      var draw = function (moved) {
        ol.innerHTML = '';
        S.forEach(function (s, i) {
          var li = U.make('li', i === moved ? 'fx-mv' : '', ol);
          li.innerHTML = '<span>' + s[0] + '</span><small>' + f(s[1]) + '</small><button type="button" aria-label="Monter ' + s[0] + '"' + (i ? '' : ' disabled') + '>▲</button><button type="button" aria-label="Descendre ' + s[0] + '"' + (i < S.length - 1 ? '' : ' disabled') + '>▼</button>';
          var B = li.querySelectorAll('button');
          B[0].addEventListener('click', function () { var t = S[i]; S[i] = S[i - 1]; S[i - 1] = t; draw(i - 1); ol.children[i - 1].querySelectorAll('button')[i - 1 ? 0 : 1].focus(); });
          B[1].addEventListener('click', function () { var t = S[i]; S[i] = S[i + 1]; S[i + 1] = t; draw(i + 1); ol.children[i + 1].querySelectorAll('button')[i + 1 < S.length - 1 ? 1 : 0].focus(); });
        });
        var tot = S.reduce(function (a, b) { return a + b[1]; }, 0), p = start.split(':'), end = new Date(2000, 0, 1, +p[0], +p[1] + Math.ceil(tot / 60));
        o.textContent = 'Durée ' + f(tot) + ' · fin vers ' + end.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
      };
      draw();
    }
  });

  // Une forme d'onde qu'on parcourt du doigt
  FX.register('waveform-scrub', {
    setup: function (el) {
      var n = 64, seed = U.num(el, 'fxSeed', 4), d = U.num(el, 'fxDuration', 214), R = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }, box = U.make('div', 'fx-wv', el), o = U.make('output', '', el), q = .3;
      for (var i = 0; i < n; i++) U.make('i', '', box).style.height = (20 + Math.abs(Math.sin(i * .35)) * 50 + R() * 30) + '%';
      box.tabIndex = 0;
      box.setAttribute('role', 'slider'); box.setAttribute('aria-label', 'Position dans le morceau'); box.setAttribute('aria-valuemin', 0); box.setAttribute('aria-valuemax', d);
      var f = function (s) { return Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0'); };
      var set = function (v) {
        q = U.clamp(v, 0, 1);
        Array.prototype.forEach.call(box.children, function (b, i) { b.classList.toggle('fx-on', i / n < q); });
        o.textContent = f(q * d) + ' / ' + f(d);
        box.setAttribute('aria-valuenow', Math.round(q * d)); box.setAttribute('aria-valuetext', f(q * d));
      };
      var at = function (e) { var r = box.getBoundingClientRect(); set((e.clientX - r.left) / r.width); };
      box.addEventListener('pointerdown', function (e) { at(e); box._d = true; });
      box.addEventListener('pointermove', function (e) { if (box._d) at(e); });
      window.addEventListener('pointerup', function () { box._d = false; });
      box.addEventListener('keydown', function (e) { var k = { ArrowLeft: -5, ArrowRight: 5 }[e.key]; if (k) { e.preventDefault(); set(q + k / d); } });
      set(q);
    }
  });

  // Un métronome à balancier qui bat le tempo
  FX.register('metronome-pendulum', {
    setup: function (el) {
      var T = [[60, 'Largo'], [76, 'Adagio'], [108, 'Andante'], [120, 'Moderato'], [156, 'Allegro'], [200, 'Presto']];
      el.innerHTML = '<div class="fx-mtp" aria-hidden="true"><i></i></div><label>Tempo <b></b><input type="range" min="40" max="208"></label><output aria-live="polite"></output>';
      var r = el.querySelector('input'), o = el.querySelector('output');
      r.value = U.num(el, 'fxBpm', 96);
      var go = function () {
        var b = +r.value, n = (T.filter(function (t) { return b <= t[0]; })[0] || T[T.length - 1])[1];
        el.style.setProperty('--fx-beat', (60 / b) + 's');
        el.querySelector('label b').textContent = b + ' bpm';
        o.textContent = n;
      };
      r.addEventListener('input', go);
      go();
    }
  });

  // Un plan de salle par zones, avec le prix de chacune
  FX.register('venue-zones', {
    setup: function (el) {
      var Z = [['Fosse', '0 60 100 18', 39, 'Debout'], ['Orchestre', '6 34 88 22', 59, '120 places'], ['Balcon', '14 8 72 20', 45, '64 places']];
      el.innerHTML = '<div class="fx-vz"><span class="s">Scène</span></div><output aria-live="polite">Choisissez une zone</output>';
      var box = el.firstChild, o = el.lastChild;
      Z.forEach(function (z) {
        var p = z[1].split(' '), b = U.make('button', '', box);
        b.type = 'button'; b.textContent = z[0];
        b.style.cssText = 'left:' + p[0] + '%;top:' + p[1] + '%;width:' + p[2] + '%;height:' + p[3] + '%';
        b.addEventListener('click', function () { box.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); o.innerHTML = '<b>' + z[0] + '</b> · ' + z[2] + ' € · ' + z[3]; });
      });
    }
  });

  // Des paroles qui se colorent au rythme du chant
  FX.register('karaoke-lines', {
    setup: function (el) {
      var L = (el.dataset.fxItems || 'La nuit tombe sur le port|Les lampes s\'allument une à une|On chante encore un peu').split('|'), box = U.make('div', 'fx-kl', el), W = [];
      el.setAttribute('aria-label', L.join('. '));
      box.setAttribute('aria-hidden', 'true');
      L.forEach(function (l) { var p = U.make('p', '', box); l.split(' ').forEach(function (w) { W.push(U.make('span', '', p)); W[W.length - 1].textContent = w; p.appendChild(document.createTextNode(' ')); }); });
      el._fxW = W; el._fxK = 0; el._fxT = 0;
    },
    tick: function (el, dt) {
      if (U.reduced) { el._fxW.forEach(function (w) { w.classList.add('fx-sung'); }); return; }
      el._fxT += dt;
      if (el._fxT < 60 / U.num(el, 'fxBpm', 110)) return;
      el._fxT = 0;
      var W = el._fxW, k = el._fxK;
      if (k >= W.length) { W.forEach(function (w) { w.classList.remove('fx-sung', 'fx-now'); }); el._fxK = 0; return; }
      if (k) W[k - 1].classList.replace('fx-now', 'fx-sung');
      W[k].classList.add('fx-now');
      var p = W[k].parentNode;
      p.parentNode.querySelectorAll('p').forEach(function (x) { x.classList.toggle('fx-cur', x === p); });
      el._fxK++;
    }
  });

  // Des pochettes en éventail : celle qu'on désigne passe devant
  FX.register('album-fan', {
    setup: function (el) {
      var A = (el.dataset.fxItems || 'Premier jour:assets/dune.svg:2021|Rives:assets/wave.svg:2023|Nuit claire:assets/city.svg:2025').split('|').map(function (r) { return r.split(':'); }), box = U.make('div', 'fx-af2', el), o = U.make('output', '', el), n = A.length;
      o.setAttribute('aria-live', 'polite');
      A.forEach(function (a, i) {
        var b = U.make('button', '', box);
        b.type = 'button'; b.setAttribute('aria-label', a[0] + ', ' + a[2]);
        b.style.setProperty('--fx-r', (i - (n - 1) / 2) * 14 + 'deg');
        b.style.setProperty('--fx-x', (i - (n - 1) / 2) * 40 + 'px');
        b.innerHTML = '<img alt="" src="' + a[1] + '">';
        var say = function () { box.querySelectorAll('button').forEach(function (x) { x.classList.toggle('fx-on', x === b); }); o.innerHTML = '<b>' + a[0] + '</b> · ' + a[2]; };
        b.addEventListener('mouseenter', say); b.addEventListener('focus', say); b.addEventListener('click', say);
      });
    }
  });

  // Une cassette dont la bande passe d'une bobine à l'autre
  FX.register('cassette-reels', {
    setup: function (el) {
      el.innerHTML = '<div class="fx-cs5" aria-hidden="true"><i class="l"></i><i class="r"></i><b>' + (el.dataset.fxTitle || 'Face A') + '</b></div><div class="fx-cs5-b"><button type="button" data-v="-3" aria-label="Rembobiner">◀◀</button><button type="button" data-v="1" aria-label="Lecture">▶</button><button type="button" data-v="0" aria-label="Stop">■</button></div>';
      el._fxQ = .3; el._fxV = 0; el._fxA = 0;
      el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { el._fxV = +b.dataset.v; el.querySelectorAll('.fx-cs5-b button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); } });
    },
    tick: function (el, dt) {
      el._fxQ = U.clamp(el._fxQ + el._fxV * dt * .02, 0, 1);
      if (el._fxQ === 0 || el._fxQ === 1) el._fxV = 0;
      el._fxA += el._fxV * dt * 260;
      el.style.setProperty('--fx-q', el._fxQ);
      el.style.setProperty('--fx-a', el._fxA + 'deg');
    }
  });

  // Un spectre circulaire qui pulse au tempo
  FX.register('radial-spectrum', {
    setup: function (el) {
      var n = U.num(el, 'fxBars', 48), box = U.make('div', 'fx-rs3', el);
      box.setAttribute('aria-hidden', 'true');
      el._fxB = [];
      for (var i = 0; i < n; i++) { var b = U.make('i', '', box); b.style.transform = 'rotate(' + (i / n * 360) + 'deg)'; el._fxB.push(b); }
      U.make('u', '', box);
    },
    tick: function (el, dt, t) {
      if (U.reduced) return;
      var bpm = U.num(el, 'fxBpm', 120), beat = Math.pow(Math.max(0, Math.cos(t * bpm / 60 * Math.PI)), 6);
      el._fxB.forEach(function (b, i) {
        var v = .25 + .35 * Math.abs(Math.sin(i * .9 + t * 2.1)) * (1 - i / el._fxB.length * .5) + beat * .4;
        b.style.setProperty('--fx-v', v.toFixed(3));
      });
      el.style.setProperty('--fx-beat', beat.toFixed(3));
    }
  });

  // Une portée en clé de sol : cliquer pour poser une note et l'entendre
  FX.register('staff-notes', {
    setup: function (el) {
      var N = ['Do', 'Ré', 'Mi', 'Fa', 'Sol', 'La', 'Si', 'Do', 'Ré', 'Mi', 'Fa', 'Sol'], F = [261.6, 293.7, 329.6, 349.2, 392, 440, 493.9, 523.3, 587.3, 659.3, 698.5, 784], ctx = null, x = 26;
      el.innerHTML = '<svg viewBox="0 0 200 90" role="img" aria-label="Portée en clé de sol"><g class="l"><line x1="4" x2="196" y1="22" y2="22"/><line x1="4" x2="196" y1="32" y2="32"/><line x1="4" x2="196" y1="42" y2="42"/><line x1="4" x2="196" y1="52" y2="52"/><line x1="4" x2="196" y1="62" y2="62"/></g><text x="6" y="60">𝄞</text><g class="n"></g></svg><output aria-live="polite">Cliquez sur la portée</output><button type="button">Effacer</button>';
      var s = el.querySelector('svg'), g = el.querySelector('.n'), o = el.querySelector('output');
      s.addEventListener('pointerdown', function (e) {
        var r = s.getBoundingClientRect(), y = (e.clientY - r.top) / r.height * 90, k = U.clamp(Math.round((72 - y) / 5), 0, N.length - 1), cy = 72 - k * 5;
        if (x > 190) { g.innerHTML = ''; x = 26; }
        var h = '<ellipse cx="' + x + '" cy="' + cy + '" rx="5" ry="3.8"/><line x1="' + (x + 4.5) + '" x2="' + (x + 4.5) + '" y1="' + cy + '" y2="' + (cy - 26) + '"/>';
        if (k === 0) h += '<line class="ad" x1="' + (x - 8) + '" x2="' + (x + 8) + '" y1="72" y2="72"/>';
        g.insertAdjacentHTML('beforeend', h);
        x += 18;
        o.textContent = N[k];
        try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); var os = ctx.createOscillator(), gn = ctx.createGain(), t = ctx.currentTime; os.type = 'sine'; os.frequency.value = F[k]; gn.gain.setValueAtTime(.2, t); gn.gain.exponentialRampToValueAtTime(.001, t + .8); os.connect(gn); gn.connect(ctx.destination); os.start(t); os.stop(t + .9); } catch (err) {}
      });
      el.querySelector('button').addEventListener('click', function () { g.innerHTML = ''; x = 26; o.textContent = 'Portée effacée'; });
    }
  });

  // Construire une gamme : une tonique, un mode, et ses notes
  FX.register('scale-builder', {
    setup: function (el) {
      var N = ['Do', 'Do♯', 'Ré', 'Ré♯', 'Mi', 'Fa', 'Fa♯', 'Sol', 'Sol♯', 'La', 'La♯', 'Si'], M = { Majeur: [2, 2, 1, 2, 2, 2, 1], Mineur: [2, 1, 2, 2, 1, 2, 2], Pentatonique: [2, 2, 3, 2, 3], Blues: [3, 2, 1, 1, 3, 2] };
      el.innerHTML = '<div class="fx-sc3"><select aria-label="Tonique">' + N.map(function (n) { return '<option>' + n + '</option>'; }).join('') + '</select><select aria-label="Mode">' + Object.keys(M).map(function (k) { return '<option>' + k + '</option>'; }).join('') + '</select></div><div class="fx-sc3-k" aria-hidden="true"></div><output aria-live="polite"></output>';
      var S = el.querySelectorAll('select'), k = el.querySelector('.fx-sc3-k'), o = el.querySelector('output');
      N.forEach(function (n) { U.make('i', n.indexOf('♯') > 0 ? 'b' : '', k); });
      var go = function () {
        var r = S[0].selectedIndex, I = M[S[1].value], set = [r], c = r;
        I.slice(0, -1).forEach(function (s) { c = (c + s) % 12; set.push(c); });
        Array.prototype.forEach.call(k.children, function (x, i) { x.classList.toggle('fx-on', set.indexOf(i) >= 0); x.classList.toggle('fx-root', i === r); });
        o.textContent = set.map(function (i) { return N[i]; }).join(' · ');
      };
      el.addEventListener('change', go);
      go();
    }
  });

  // Un bouton rotatif d'ampli, de 0 à 11
  FX.register('volume-knob', {
    setup: function (el) {
      var v = U.num(el, 'fxValue', 5), y0 = null, v0 = 0;
      el.innerHTML = '<div class="fx-vk" role="slider" tabindex="0" aria-label="' + (el.dataset.fxLabel || 'Volume') + '" aria-valuemin="0" aria-valuemax="11"><i></i></div><b></b>';
      var k = el.firstChild, b = el.querySelector('b');
      var set = function (x) { v = Math.round(U.clamp(x, 0, 11) * 2) / 2; el.style.setProperty('--fx-a', (-135 + v / 11 * 270) + 'deg'); k.setAttribute('aria-valuenow', v); b.textContent = String(v).replace('.', ','); el.classList.toggle('fx-max', v === 11); };
      k.addEventListener('pointerdown', function (e) { y0 = e.clientY; v0 = v; if (e.isTrusted) k.setPointerCapture(e.pointerId); });
      k.addEventListener('pointermove', function (e) { if (y0 !== null) set(v0 + (y0 - e.clientY) / 12); });
      k.addEventListener('pointerup', function () { y0 = null; });
      k.addEventListener('wheel', function (e) { e.preventDefault(); set(v + (e.deltaY < 0 ? .5 : -.5)); }, { passive: false });
      k.addEventListener('keydown', function (e) { var d = { ArrowUp: .5, ArrowRight: .5, ArrowDown: -.5, ArrowLeft: -.5, Home: -11, End: 11 }[e.key]; if (d) { e.preventDefault(); set(v + d); } });
      set(v);
    }
  });

  // Un plan humeur et énergie : choisir un coin, trouver le morceau
  FX.register('mood-plot', {
    setup: function (el) {
      var S = (el.dataset.fxItems || 'Aube:.2:.7|Course:.9:.8|Pluie:.25:.2|Fête:.85:.95|Nuit:.4:.35|Route:.65:.55').split('|').map(function (r) { var p = r.split(':'); return [p[0], +p[1], +p[2]]; }), box = U.make('div', 'fx-mp3', el), o = U.make('output', '', el);
      o.setAttribute('aria-live', 'polite');
      box.innerHTML = '<span class="x">Énergie →</span><span class="y">Humeur →</span><b></b>';
      S.forEach(function (s) { var d = U.make('i', '', box); d.style.left = s[1] * 100 + '%'; d.style.bottom = s[2] * 100 + '%'; d.title = s[0]; });
      var mark = box.querySelector('b'), D = box.querySelectorAll('i');
      var pick = function (x, y) {
        var best = 0, bd = 9;
        S.forEach(function (s, i) { var d = Math.hypot(s[1] - x, s[2] - y); if (d < bd) { bd = d; best = i; } });
        mark.style.left = x * 100 + '%'; mark.style.bottom = y * 100 + '%';
        D.forEach(function (d, i) { d.classList.toggle('fx-on', i === best); });
        o.innerHTML = 'À écouter : <b>' + S[best][0] + '</b>';
      };
      box.addEventListener('pointerdown', function (e) { var r = box.getBoundingClientRect(); pick(U.clamp((e.clientX - r.left) / r.width, 0, 1), U.clamp(1 - (e.clientY - r.top) / r.height, 0, 1)); });
      box.tabIndex = 0;
      box.setAttribute('aria-label', 'Plan humeur et énergie, flèches pour se déplacer');
      var cx = .5, cy = .5;
      box.addEventListener('keydown', function (e) { var k = { ArrowLeft: [-.1, 0], ArrowRight: [.1, 0], ArrowUp: [0, .1], ArrowDown: [0, -.1] }[e.key]; if (k) { e.preventDefault(); cx = U.clamp(cx + k[0], 0, 1); cy = U.clamp(cy + k[1], 0, 1); pick(cx, cy); } });
      pick(.5, .5);
    }
  });

  // Une programmation de festival : on choisit ses concerts, les conflits sautent aux yeux
  FX.register('festival-lineup', {
    setup: function (el) {
      var C = (el.dataset.fxItems || 'Grande scène:Lumen:18:19.5|Grande scène:Tamaris:20:21.5|Chapiteau:Ondes:19:20|Chapiteau:Nadir:21:22.5|Clairière:Folk Rive:18.5:19.5').split('|').map(function (r) { var p = r.split(':'); return { s: p[0], n: p[1], a: +p[2], b: +p[3] }; }), st = Array.from(new Set(C.map(function (c) { return c.s; }))), A = 18, B = 23;
      el.innerHTML = '<div class="fx-fl"></div><output aria-live="polite">Touchez vos concerts</output>';
      var box = el.firstChild, o = el.lastChild;
      st.forEach(function (s) { var r = U.make('div', '', box); U.make('span', '', r).textContent = s; var t = U.make('div', '', r); C.filter(function (c) { return c.s === s; }).forEach(function (c) { var b = U.make('button', '', t); b.type = 'button'; b.textContent = c.n; b.setAttribute('aria-pressed', 'false'); b.setAttribute('aria-label', c.n + ', ' + c.s + ', de ' + c.a + ' h à ' + c.b + ' h'); b.style.left = (c.a - A) / (B - A) * 100 + '%'; b.style.width = (c.b - c.a) / (B - A) * 100 + '%'; c.btn = b; b.addEventListener('click', function () { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); go(); }); }); });
      var go = function () {
        var on = C.filter(function (c) { return c.btn.getAttribute('aria-pressed') === 'true'; }), clash = [];
        C.forEach(function (c) { c.btn.classList.remove('fx-clash'); });
        on.forEach(function (x, i) { on.slice(i + 1).forEach(function (y) { if (x.a < y.b && y.a < x.b) { x.btn.classList.add('fx-clash'); y.btn.classList.add('fx-clash'); clash.push(x.n + ' et ' + y.n); } }); });
        o.textContent = !on.length ? 'Touchez vos concerts' : clash.length ? 'Conflit : ' + clash.join(', ') : on.length + ' concerts, aucun conflit';
      };
    }
  });

  // Une boîte à rythmes : on allume des pas, la boucle les joue
  FX.register('step-sequencer', {
    setup: function (el) {
      var R = [['Kick', 60], ['Snare', 0], ['Hat', 1]], n = 8, ctx = null, k = 0, iv = null;
      var g = U.make('div', 'fx-sq', el), b = U.make('button', 'fx-sq-p', el);
      R.forEach(function (r, y) { U.make('span', '', g).textContent = r[0]; for (var x = 0; x < n; x++) { var c = U.make('button', '', g); c.type = 'button'; c.setAttribute('aria-pressed', (y === 0 && x % 4 === 0) || (y === 1 && x % 4 === 2) || (y === 2 && x % 2 === 1)); c.setAttribute('aria-label', r[0] + ', pas ' + (x + 1)); c.dataset.r = y; c.dataset.x = x; c.addEventListener('click', function () { this.setAttribute('aria-pressed', this.getAttribute('aria-pressed') !== 'true'); }); } });
      var hit = function (y) {
        var t = ctx.currentTime;
        if (y === 0) { var o = ctx.createOscillator(), a = ctx.createGain(); o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(40, t + .2); a.gain.setValueAtTime(.7, t); a.gain.exponentialRampToValueAtTime(.001, t + .25); o.connect(a); a.connect(ctx.destination); o.start(t); o.stop(t + .3); return; }
        var d = y === 1 ? .15 : .04, nn = ctx.sampleRate * d, buf = ctx.createBuffer(1, nn, ctx.sampleRate), ch = buf.getChannelData(0);
        for (var i = 0; i < nn; i++) ch[i] = Math.random() * 2 - 1;
        var s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), gg = ctx.createGain();
        s.buffer = buf; f.type = 'highpass'; f.frequency.value = y === 1 ? 1200 : 7000; gg.gain.setValueAtTime(.35, t); gg.gain.exponentialRampToValueAtTime(.001, t + d);
        s.connect(f); f.connect(gg); gg.connect(ctx.destination); s.start(t);
      };
      var step = function () {
        g.querySelectorAll('button').forEach(function (c) { c.classList.toggle('fx-now', +c.dataset.x === k); if (+c.dataset.x === k && c.getAttribute('aria-pressed') === 'true') { try { hit(+c.dataset.r); } catch (err) {} } });
        k = (k + 1) % n;
      };
      b.type = 'button'; b.textContent = 'Lecture'; b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', function () {
        var on = !iv;
        if (on) { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); iv = setInterval(step, 60000 / U.num(el, 'fxBpm', 110) / 2); }
        else { clearInterval(iv); iv = null; g.querySelectorAll('.fx-now').forEach(function (c) { c.classList.remove('fx-now'); }); }
        b.setAttribute('aria-pressed', on); b.textContent = on ? 'Stop' : 'Lecture';
      });
    }
  });

  // Un titre dont les lettres sautent au tempo
  FX.register('beat-letters', {
    setup: function (el) {
      el.setAttribute('aria-label', el.textContent.trim());
      U.splitChars(el);
      el.querySelectorAll('.fx-char').forEach(function (c, i) { c.setAttribute('aria-hidden', 'true'); c.style.setProperty('--fx-i', i % 4); });
      el.style.setProperty('--fx-beat', (60 / U.num(el, 'fxBpm', 118)) + 's');
    }
  });

  // Un crossfader : passer d'une platine à l'autre sans trou de son
  FX.register('crossfader', {
    setup: function (el) {
      el.innerHTML = '<div class="fx-cf2" aria-hidden="true"><div><b>A</b><i class="a"></i></div><div><b>B</b><i class="b"></i></div></div><input type="range" min="0" max="100" aria-label="Mixage entre A et B"><output aria-live="polite"></output>';
      var r = el.querySelector('input'), o = el.querySelector('output');
      r.value = U.num(el, 'fxValue', 30);
      var go = function () {
        var q = r.value / 100, a = Math.cos(q * Math.PI / 2), b = Math.sin(q * Math.PI / 2);
        el.style.setProperty('--fx-a', a.toFixed(3)); el.style.setProperty('--fx-b', b.toFixed(3));
        o.textContent = 'A ' + Math.round(a * 100) + ' % · B ' + Math.round(b * 100) + ' %';
      };
      r.addEventListener('input', go);
      go();
    }
  });

  // Une barre de lecture en cours, avec un titre qui défile s'il est trop long
  FX.register('now-playing', {
    setup: function (el) {
      var t = el.dataset.fxTitle || 'Les nuits blanches sur le port, version longue', a = el.dataset.fxArtist || 'Rives', d = U.num(el, 'fxDuration', 247), p = U.num(el, 'fxAt', 63), on = true;
      el.innerHTML = '<i class="fx-np3-c" aria-hidden="true"></i><div class="fx-np3"><div class="fx-np3-t"><span>' + t + '</span></div><small>' + a + '</small><div class="fx-np3-b" aria-hidden="true"><i></i></div><small class="tm"></small></div><button type="button" aria-label="Pause">❚❚</button>';
      var bar = el.querySelector('.fx-np3-b i'), tm = el.querySelector('.tm'), b = el.querySelector('button'), sp = el.querySelector('.fx-np3-t span'), box = el.querySelector('.fx-np3-t');
      var f = function (s) { return Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0'); };
      el._fxTick = function (dt) { if (on) p = (p + dt) % d; bar.style.width = p / d * 100 + '%'; tm.textContent = f(p) + ' / ' + f(d); };
      b.addEventListener('click', function () { on = !on; b.textContent = on ? '❚❚' : '▶'; b.setAttribute('aria-label', on ? 'Pause' : 'Lecture'); el.classList.toggle('fx-paused', !on); });
      requestAnimationFrame(function () { el.classList.toggle('fx-long', sp.scrollWidth > box.clientWidth); el.style.setProperty('--fx-over', -(sp.scrollWidth - box.clientWidth + 8) + 'px'); });
      el._fxTick(0);
    },
    tick: function (el, dt) { if (el._fxTick) el._fxTick(dt); }
  });

  // Un vumètre à aiguille, avec son inertie de vrai cadran
  FX.register('vu-meter', {
    setup: function (el) {
      el.setAttribute('aria-hidden', 'true');
      el.innerHTML = '<div class="fx-vu"><span>VU</span><i></i><u></u></div>';
      el._fxL = 0; el._fxV = 0;
    },
    tick: function (el, dt, t) {
      if (U.reduced) { el.style.setProperty('--fx-a', '-10deg'); return; }
      var target = .45 + .3 * Math.sin(t * 3.1) * Math.sin(t * 1.3) + (Math.sin(t * 7) > .9 ? .3 : 0);
      el._fxV += (target - el._fxL) * dt * 40 - el._fxV * dt * 9;
      el._fxL = U.clamp(el._fxL + el._fxV * dt, 0, 1.05);
      el.style.setProperty('--fx-a', (-50 + el._fxL * 100).toFixed(1) + 'deg');
      el.classList.toggle('fx-peak', el._fxL > .85);
    }
  });

  // Le cercle des quintes : une tonalité, ses voisines et sa relative mineure
  FX.register('fifths-circle', {
    setup: function (el) {
      var M = ['Do', 'Sol', 'Ré', 'La', 'Mi', 'Si', 'Fa♯', 'Ré♭', 'La♭', 'Mi♭', 'Si♭', 'Fa'], m = ['la', 'mi', 'si', 'fa♯', 'do♯', 'sol♯', 'ré♯', 'si♭', 'fa', 'do', 'sol', 'ré'], A = ['0', '1♯', '2♯', '3♯', '4♯', '5♯', '6♯', '5♭', '4♭', '3♭', '2♭', '1♭'];
      var box = U.make('div', 'fx-fc3', el), o = U.make('output', '', el);
      box.setAttribute('role', 'radiogroup'); box.setAttribute('aria-label', 'Tonalités');
      o.setAttribute('aria-live', 'polite');
      M.forEach(function (k, i) {
        var a = i / 12 * 6.283 - 1.571, b = U.make('button', '', box);
        b.type = 'button'; b.setAttribute('role', 'radio'); b.textContent = k;
        b.style.left = 50 + Math.cos(a) * 40 + '%'; b.style.top = 50 + Math.sin(a) * 40 + '%';
        b.addEventListener('click', function () {
          box.querySelectorAll('button').forEach(function (x, j) { var d = (j - i + 12) % 12; x.setAttribute('aria-checked', j === i); x.classList.toggle('fx-near', d === 1 || d === 11); });
          o.innerHTML = '<b>' + k + ' majeur</b> · ' + A[i] + ' · relative ' + m[i] + ' mineur';
        });
        if (!i) b.click();
      });
    }
  });
})(window.FX);
