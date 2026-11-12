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

  // Un résumé en bref, ou complet
  FX.register('abstract-toggle', {
    setup: function (el) {
      var S = el.dataset.fxShort || 'Les marées lentes protègent mieux les dunes que prévu.', L = el.dataset.fxLong || 'Nous avons suivi douze plages pendant trois hivers. Lorsque la marée monte lentement, le sable se redépose davantage au pied des dunes, ce qui limite leur recul. L\'effet disparaît lors des tempêtes fortes. Données fictives.';
      el.innerHTML = '<div class="fx-abt" role="tablist" aria-label="Résumé"><button type="button" role="tab" aria-selected="true">En bref</button><button type="button" role="tab" aria-selected="false">Résumé complet</button></div><div class="fx-abt-b"><p></p></div>';
      var T = el.querySelectorAll('[role=tab]'), box = el.querySelector('.fx-abt-b'), p = box.querySelector('p');
      var show = function (i) {
        var h0 = box.offsetHeight;
        T.forEach(function (t, j) { t.setAttribute('aria-selected', i === j); });
        p.textContent = i ? L : S; p.className = i ? '' : 'fx-abt-s';
        var h1 = box.scrollHeight;
        if (!U.reduced) box.animate([{ height: h0 + 'px' }, { height: h1 + 'px' }], { duration: 300, easing: 'ease-out' });
        p.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300 });
      };
      T.forEach(function (t, i) { t.addEventListener('click', function () { show(i); }); });
      show(0);
    }
  });

  // Un tableau de données qui se trie, lignes animées
  FX.register('dataset-sort', {
    setup: function (el) {
      var H = ['Station', 'Temp. °C', 'Vent km/h'], D = (el.dataset.fxItems || 'Nord:11.2:24|Port:13.5:31|Colline:9.8:18|Phare:12.1:42|Marais:10.4:12').split('|').map(function (r) { return r.split(':'); }), col = -1, dir = 1;
      el.innerHTML = '<table><caption>Relevés fictifs</caption><thead><tr>' + H.map(function (h, i) { return '<th aria-sort="none"><button type="button">' + h + '</button></th>'; }).join('') + '</tr></thead><tbody>' + D.map(function (r) { return '<tr>' + r.map(function (c, i) { return '<td>' + (i ? (+c).toLocaleString('fr-FR') : c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>';
      var tb = el.querySelector('tbody'), th = el.querySelectorAll('th');
      th.forEach(function (t, i) {
        t.querySelector('button').addEventListener('click', function () {
          dir = col === i ? -dir : 1; col = i;
          th.forEach(function (x, j) { x.setAttribute('aria-sort', j === i ? (dir > 0 ? 'ascending' : 'descending') : 'none'); });
          var R = [].slice.call(tb.rows), first = R.map(function (r) { return r.getBoundingClientRect().top; });
          var val = function (r) { var v = r.cells[i].textContent; return i ? parseFloat(v.replace(',', '.')) : v; };
          R.slice().sort(function (a, b) { var x = val(a), y = val(b); return (x > y ? 1 : x < y ? -1 : 0) * dir; }).forEach(function (r) { tb.appendChild(r); });
          if (!U.reduced) R.forEach(function (r, k) { var dy = first[k] - r.getBoundingClientRect().top; if (dy) r.animate([{ transform: 'translateY(' + dy + 'px)' }, { transform: 'none' }], { duration: 350, easing: 'cubic-bezier(.2,.8,.2,1)' }); });
        });
      });
    }
  });
})(window.FX);
