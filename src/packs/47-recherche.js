/* Pack 47 — Recherche */
(function (FX) {
  'use strict';
  var U = FX.util;

  // Citer un article dans le style de son choix
  FX.register('citation-format', {
    setup: function (el) {
      var d = JSON.parse(el.dataset.fxData || '{"nom":"Orsel","prenom":"Camille","annee":"2026","titre":"Les marées lentes du golfe","revue":"Revue fictive des littoraux","vol":"12","num":"3","pages":"45-61"}');
      var S = {
        'Auteur-date': d.nom + ', ' + d.prenom[0] + '. (' + d.annee + '). ' + d.titre + '. ' + d.revue + ', ' + d.vol + '(' + d.num + '), ' + d.pages + '.',
        'Numérique': '[1] ' + d.prenom[0] + '. ' + d.nom + ', « ' + d.titre + ' », ' + d.revue + ', vol. ' + d.vol + ', no ' + d.num + ', p. ' + d.pages + ', ' + d.annee + '.',
        'BibTeX': '@article{' + d.nom.toLowerCase() + d.annee + ',\n  author = {' + d.nom + ', ' + d.prenom + '},\n  title = {' + d.titre + '},\n  journal = {' + d.revue + '},\n  year = {' + d.annee + '},\n  volume = {' + d.vol + '},\n  number = {' + d.num + '},\n  pages = {' + d.pages.replace('-', '--') + '}\n}'
      };
      el.innerHTML = '<div class="fx-ctf-t" role="group" aria-label="Style de citation"></div><pre tabindex="0"></pre><button type="button" class="fx-ctf-c">Copier</button><small aria-live="polite">Référence fictive</small>';
      var g = el.querySelector('.fx-ctf-t'), pre = el.querySelector('pre'), c = el.querySelector('.fx-ctf-c'), s = el.querySelector('small');
      Object.keys(S).forEach(function (k, i) {
        var b = U.make('button', '', g); b.type = 'button'; b.textContent = k;
        b.addEventListener('click', function () { g.querySelectorAll('button').forEach(function (y) { y.setAttribute('aria-pressed', y === b); }); pre.textContent = S[k]; pre.classList.remove('fx-go'); void pre.offsetWidth; pre.classList.add('fx-go'); });
        if (!i) b.click();
      });
      c.addEventListener('click', function () { if (navigator.clipboard) navigator.clipboard.writeText(pre.textContent).then(function () { s.textContent = 'Copié dans le presse-papiers'; }, function () { s.textContent = 'Copie impossible : sélectionnez le texte'; }); c.classList.remove('fx-go'); void c.offsetWidth; c.classList.add('fx-go'); });
    }
  });
})(window.FX);
