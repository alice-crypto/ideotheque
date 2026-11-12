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
})(window.FX);
