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
})(window.FX);
