/* Pack 45 — Édition */
(function (FX) {
  'use strict';
  var U = FX.util;

  // Un livre en volume qui pivote pour montrer son dos
  FX.register('book-spin', {
    setup: function (el) {
      var t = el.dataset.fxTitle || 'Les Marées lentes', a = el.dataset.fxAuthor || 'Camille Orsel';
      el.style.setProperty('--fx-c', el.dataset.fxColor || '#1f4e79');
      el.innerHTML = '<button type="button" aria-pressed="false" aria-label="Retourner le livre ' + t + '"><div class="fx-bks"><div class="fx-bks-f"><b>' + t + '</b><small>' + a + '</small></div><div class="fx-bks-s"><span>' + t + '</span></div><div class="fx-bks-p"></div><div class="fx-bks-b"></div></div></button><p>' + t + ', ' + a + ' (titre fictif)</p>';
      var b = el.querySelector('button');
      el._fxSpin = function () { var o = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', o); };
      b.addEventListener('click', el._fxSpin);
    },
    trigger: function (el) { el._fxSpin(); }
  });

  // Une étagère : on tire un livre pour lire sa fiche
  FX.register('shelf-browse', {
    setup: function (el) {
      var B = (el.dataset.fxItems || 'Le Phare:Noé Variel:#8c2f39:120|Sel et cendre:Lou Berthe:#2c5d63:104|Archipel:Sacha Ivel:#c28b2c:128|Nuit de mars:Elio Danse:#3b3f6b:112|La Halte:Romy Sorel:#5d7a3a:98|Vent d\'ouest:Tam Ruel:#7a4e8c:118').split('|').map(function (r) { return r.split(':'); }), sh = U.make('div', 'fx-shb', el), o = U.make('output', '', el);
      o.setAttribute('aria-live', 'polite');
      o.textContent = 'Choisissez un livre sur l\'étagère.';
      B.forEach(function (b, i) {
        var x = U.make('button', '', sh);
        x.type = 'button'; x.setAttribute('aria-pressed', 'false');
        x.style.background = b[2]; x.style.height = b[3] + 'px'; x.style.setProperty('--fx-i', i);
        x.innerHTML = '<span>' + b[0] + '</span>';
        x.addEventListener('click', function () {
          sh.querySelectorAll('button').forEach(function (y) { y.setAttribute('aria-pressed', y === x); });
          o.innerHTML = '<b>' + b[0] + '</b>, ' + b[1] + ' <small>(titres fictifs)</small>';
        });
      });
    }
  });
})(window.FX);
