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
})(window.FX);
