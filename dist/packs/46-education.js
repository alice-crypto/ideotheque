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
})(window.FX);
