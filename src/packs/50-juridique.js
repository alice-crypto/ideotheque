/* Pack 50 — Juridique */
(function (FX) {
  'use strict';
  var U = FX.util;

  // Les termes définis d'un contrat, expliqués sur place
  FX.register('defined-terms', {
    setup: function (el) {
      var D = JSON.parse(el.dataset.fxData || '{"Prestataire":"La société qui réalise le service décrit à l\'article 2.","Client":"La personne qui commande le service.","Livrables":"Les fichiers remis au Client à la fin de la mission."}'), p = el.querySelector('p') || el, o = U.make('div', 'fx-dft', el);
      o.setAttribute('role', 'note'); o.setAttribute('aria-live', 'polite');
      var h = p.innerHTML;
      Object.keys(D).forEach(function (k) { h = h.replace(new RegExp('\\b(' + k + ')\\b', 'g'), '<button type="button" class="fx-dft-t" data-k="' + k + '">$1</button>'); });
      p.innerHTML = h;
      p.querySelectorAll('.fx-dft-t').forEach(function (b) {
        b.addEventListener('click', function () { var on = !b.classList.contains('fx-on'); p.querySelectorAll('.fx-dft-t').forEach(function (x) { x.classList.toggle('fx-on', on && x.dataset.k === b.dataset.k); }); o.innerHTML = on ? '<b>« ' + b.dataset.k + ' »</b> désigne : ' + D[b.dataset.k] : ''; o.classList.remove('fx-go'); void o.offsetWidth; if (on) o.classList.add('fx-go'); });
      });
    }
  });
})(window.FX);
