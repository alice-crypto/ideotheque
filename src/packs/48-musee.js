/* Pack 48 — Musées */
(function (FX) {
  'use strict';
  var U = FX.util;

  // Un cartel d'œuvre, avec son commentaire
  FX.register('artwork-label', {
    entrance: true,
    setup: function (el) {
      var d = JSON.parse(el.dataset.fxData || '{"titre":"Marée basse au couchant","auteur":"Atelier fictif","date":"vers 1890","tech":"Huile sur toile","dim":"54 × 73 cm","inv":"Inv. 0000.1","com":"Le peintre a laissé la toile apparaître par endroits, pour faire vibrer la lumière sur le sable mouillé."}'), id = 'fxal' + Math.floor(U.rand(1e5, 1e6));
      el.innerHTML = '<b>' + d.auteur + '</b><i>' + d.titre + '</i><span>' + d.date + '</span><span>' + d.tech + ' · ' + d.dim + '</span><small>' + d.inv + ' · notice fictive</small><button type="button" aria-expanded="false" aria-controls="' + id + '">Lire le commentaire</button><p id="' + id + '" hidden>' + d.com + '</p>';
      var b = el.querySelector('button'), p = el.querySelector('p');
      b.addEventListener('click', function () { var o = p.hidden; p.hidden = !o; b.setAttribute('aria-expanded', o); });
    }
  });

  // Un mur d'exposition : on s'approche d'un tableau
  FX.register('gallery-wall', {
    setup: function (el) {
      var A = [['Marée basse', 'radial-gradient(circle at 70% 30%, #f4d58d 0 14%, transparent 15%), linear-gradient(#e9a86b, #c86b52 55%, #4d6a7a 56%, #2c4656)', 10, 14, 30, 22], ['Forêt d\'hiver', 'repeating-linear-gradient(90deg, #3c3a36 0 3px, transparent 3px 11px), linear-gradient(#dfe7ee, #b9c6cf)', 46, 8, 20, 30], ['Le port', 'linear-gradient(transparent 60%, #2f5d7c 60%), radial-gradient(ellipse at 50% 60%, #f6e3b4, #d9a85a)', 72, 16, 22, 18], ['Bouquet', 'radial-gradient(circle at 40% 40%, #d1495b 0 12%, transparent 13%), radial-gradient(circle at 60% 50%, #edae49 0 10%, transparent 11%), radial-gradient(circle at 50% 70%, #00798c 0 9%, transparent 10%), #f2ead8', 14, 46, 18, 22]];
      el.innerHTML = '<div class="fx-glw"></div><div class="fx-glw-c"><output aria-live="polite">Choisissez un tableau</output><button type="button" hidden>Revenir au mur</button></div>';
      var w = el.querySelector('.fx-glw'), o = el.querySelector('output'), back = el.querySelector('.fx-glw-c button');
      A.forEach(function (a) {
        var b = U.make('button', '', w);
        b.type = 'button'; b.setAttribute('aria-label', 'S\'approcher de « ' + a[0] + ' »');
        b.style.cssText = 'left:' + a[2] + '%;top:' + a[3] + '%;width:' + a[4] + '%;height:' + a[5] + '%;background:' + a[1];
        b.addEventListener('click', function () { var s = Math.min(80 / a[4], 70 / a[5]), cx = a[2] + a[4] / 2, cy = a[3] + a[5] / 2; w.style.transform = 'scale(' + s + ') translate(' + (50 - cx) + '%,' + (50 - cy) + '%)'; o.innerHTML = '<i>' + a[0] + '</i> · œuvre fictive'; back.hidden = false; back.focus(); });
      });
      back.addEventListener('click', function () { w.style.transform = ''; o.textContent = 'Choisissez un tableau'; back.hidden = true; });
      el.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !back.hidden) back.click(); });
    }
  });

  // Un audioguide : on tape le numéro affiché près de l'œuvre
  FX.register('audio-guide', {
    setup: function (el) {
      var S = JSON.parse(el.dataset.fxData || '{"12":"Marée basse au couchant. Regardez comme le ciel se reflète dans le sable mouillé.","27":"Le port. Le peintre a ajouté les bateaux en dernier, en quelques touches.","35":"Bouquet. Les fleurs sont peintes sans dessin préalable, directement au pinceau."}'), v = '', ok = !!window.speechSynthesis;
      el.innerHTML = '<div class="fx-adg-d" aria-live="polite"><b>– –</b></div><div class="fx-adg-k">' + '123456789C0▶'.split('').map(function (k) { return '<button type="button" data-k="' + k + '"' + (k === 'C' ? ' aria-label="Effacer"' : k === '▶' ? ' aria-label="Écouter"' : '') + '>' + k + '</button>'; }).join('') + '</div><p aria-live="polite">Tapez le numéro affiché près de l\'œuvre (12, 27 ou 35)</p>';
      var d = el.querySelector('.fx-adg-d b'), p = el.querySelector('p');
      el.querySelector('.fx-adg-k').addEventListener('click', function (e) {
        var k = e.target.dataset.k; if (!k) return;
        if (k === 'C') v = ''; else if (k === '▶') { var t = S[v]; if (!t) { p.textContent = 'Numéro ' + (v || '?') + ' inconnu.'; el.classList.remove('fx-ko'); void el.offsetWidth; el.classList.add('fx-ko'); } else { p.textContent = t; el.classList.add('fx-play'); if (ok) { var u = new SpeechSynthesisUtterance(t); u.lang = 'fr-FR'; u.onend = function () { el.classList.remove('fx-play'); }; speechSynthesis.cancel(); speechSynthesis.speak(u); } else setTimeout(function () { el.classList.remove('fx-play'); }, 3000); } }
        else if (v.length < 3) v += k;
        d.textContent = v || '– –';
      });
    }
  });
})(window.FX);
