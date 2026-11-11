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
})(window.FX);
