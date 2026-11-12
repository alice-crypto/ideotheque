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

  // Un sommaire qui suit les chapitres lus
  FX.register('chapter-list', {
    entrance: true,
    setup: function (el) {
      var C = (el.dataset.fxItems || 'Le départ:12|La traversée:18|L\'île:15|Le retour:9').split('|').map(function (r) { var p = r.split(':'); return [p[0], +p[1]]; }), done = U.num(el, 'fxRead', 1), ol = U.make('ol', '', el), f = U.make('p', '', el);
      f.setAttribute('aria-live', 'polite');
      var upd = function () {
        var l = 0, n = 0;
        ol.querySelectorAll('input').forEach(function (c, i) { if (!c.checked) l += C[i][1]; else n++; });
        el.style.setProperty('--fx-p', n / C.length);
        f.innerHTML = '<i></i>' + n + ' chapitre' + (n > 1 ? 's' : '') + ' lu' + (n > 1 ? 's' : '') + ' sur ' + C.length + ', encore ' + l + ' min';
      };
      C.forEach(function (c, i) {
        var li = U.make('li', '', ol);
        li.style.setProperty('--fx-i', i);
        li.innerHTML = '<label><input type="checkbox"' + (i < done ? ' checked' : '') + '><span>' + c[0] + '</span><small>' + c[1] + ' min</small></label>';
        li.querySelector('input').addEventListener('change', upd);
      });
      upd();
    }
  });

  // Surligner un passage dans la couleur de son choix
  FX.register('highlight-note', {
    setup: function (el) {
      var txt = el.querySelector('p') || el.firstElementChild, bar = document.createElement('div'), o = U.make('output', '', el), n = 0;
      bar.className = 'fx-hln';
      bar.innerHTML = '<span>Surligner :</span><button type="button" data-c="#ffe066" aria-label="en jaune"></button><button type="button" data-c="#a6e3b8" aria-label="en vert"></button><button type="button" data-c="#f7b6c8" aria-label="en rose"></button><button type="button" data-c="" class="fx-hln-x">Effacer</button>';
      el.insertBefore(bar, el.firstChild);
      o.setAttribute('aria-live', 'polite');
      bar.querySelectorAll('[data-c]').forEach(function (b) { if (b.dataset.c) b.style.background = b.dataset.c; });
      bar.addEventListener('mousedown', function (e) { e.preventDefault(); });
      bar.addEventListener('click', function (e) {
        var c = e.target.dataset.c;
        if (c === undefined) return;
        if (!c) { txt.querySelectorAll('mark').forEach(function (m) { m.replaceWith(m.textContent); }); txt.normalize(); n = 0; o.textContent = 'Surlignages effacés'; return; }
        var s = window.getSelection();
        if (!s.rangeCount || s.isCollapsed || !txt.contains(s.anchorNode)) { o.textContent = 'Sélectionnez d\'abord un passage.'; return; }
        var m = document.createElement('mark');
        m.style.setProperty('--fx-hc', c);
        try { s.getRangeAt(0).surroundContents(m); n++; o.textContent = n + ' passage' + (n > 1 ? 's' : '') + ' surligné' + (n > 1 ? 's' : ''); } catch (err) { o.textContent = 'Sélectionnez un passage plus simple.'; }
        s.removeAllRanges();
      });
    }
  });

  // Un objectif de mots pour la séance d'écriture
  FX.register('word-goal', {
    setup: function (el) {
      var g = U.num(el, 'fxGoal', 50);
      el.innerHTML = '<textarea aria-label="Votre texte" placeholder="Écrivez ici…"></textarea><div class="fx-wg"><svg viewBox="0 0 36 36" aria-hidden="true"><circle r="15" cx="18" cy="18"/><circle r="15" cx="18" cy="18" class="fx-wg-v" pathLength="100"/></svg><p aria-live="polite"></p></div>';
      var t = el.querySelector('textarea'), p = el.querySelector('p'), was = false;
      var upd = function () {
        var n = (t.value.match(/[\p{L}\p{N}'’-]+/gu) || []).length, q = Math.min(1, n / g), ok = n >= g;
        el.style.setProperty('--fx-q', q);
        el.classList.toggle('fx-ok', ok);
        p.innerHTML = '<b>' + n + '</b> / ' + g + ' mots' + (ok ? '<br>Objectif atteint !' : '');
        if (ok && !was) { el.classList.remove('fx-pop'); void el.offsetWidth; el.classList.add('fx-pop'); }
        was = ok;
      };
      t.addEventListener('input', upd);
      upd();
    }
  });

  // Où en est mon manuscrit ?
  FX.register('manuscript-status', {
    entrance: true,
    setup: function (el) {
      var S = (el.dataset.fxItems || 'Reçu:3 févr.|Première lecture:20 févr.|Comité de lecture:en cours|Réponse:—').split('|').map(function (r) { var p = r.split(':'); return [p[0], p.slice(1).join(':')]; }), k = U.num(el, 'fxStep', 2), ol = U.make('ol', '', el);
      el._fxSet = function (n) {
        k = n;
        ol.innerHTML = S.map(function (s, i) { return '<li class="' + (i < k ? 'fx-done' : i === k ? 'fx-now' : '') + '"' + (i === k ? ' aria-current="step"' : '') + ' style="--fx-i:' + i + '"><b>' + s[0] + '</b><small>' + s[1] + '</small></li>'; }).join('');
        el.style.setProperty('--fx-p', k / (S.length - 1));
      };
      el._fxSet(k);
      el._fxN = S.length;
    },
    trigger: function (el) { el._fxSet((+getComputedStyle(el).getPropertyValue('--fx-p') * (el._fxN - 1) + 1) % el._fxN); }
  });

  // Filtrer un catalogue par genre
  FX.register('genre-filter', {
    setup: function (el) {
      var B = (el.dataset.fxItems || 'Roman:Les Marées lentes|Polar:Sept nuits à Brest|Poésie:Écume|Roman:La Halte|Jeunesse:Le chat du phare').split('|').map(function (r) { return r.split(':'); }), G = ['Tous'].concat(B.map(function (b) { return b[0]; }).filter(function (g, i, a) { return a.indexOf(g) === i; }));
      el.innerHTML = '<div class="fx-gf" role="group" aria-label="Genre"></div><ul></ul><p aria-live="polite"></p>';
      var bar = el.querySelector('.fx-gf'), ul = el.querySelector('ul'), p = el.querySelector('p');
      B.forEach(function (b) { var li = U.make('li', '', ul); li.dataset.g = b[0]; li.innerHTML = '<i>' + b[0] + '</i>' + b[1]; });
      G.forEach(function (g, i) {
        var x = U.make('button', '', bar);
        x.type = 'button'; x.textContent = g; x.setAttribute('aria-pressed', !i);
        x.addEventListener('click', function () {
          bar.querySelectorAll('button').forEach(function (y) { y.setAttribute('aria-pressed', y === x); });
          var n = 0;
          ul.querySelectorAll('li').forEach(function (li) { var on = g === 'Tous' || li.dataset.g === g; li.hidden = !on; if (on) { n++; li.style.setProperty('--fx-i', n); } });
          p.textContent = n + ' livre' + (n > 1 ? 's' : '') + ' (titres fictifs)';
        });
      });
      bar.firstChild.click();
    }
  });

  // Régler la longueur des lignes, et voir si elle reste confortable
  FX.register('line-measure', {
    setup: function (el) {
      var txt = el.querySelector('p') || el.firstElementChild, r = document.createElement('input'), o = U.make('output', '', el);
      r.type = 'range'; r.min = 110; r.max = 240; r.value = U.num(el, 'fxWidth', 235);
      r.setAttribute('aria-label', 'Largeur du texte');
      el.insertBefore(r, txt);
      o.setAttribute('aria-live', 'polite');
      var upd = function () {
        txt.style.width = r.value + 'px';
        var lh = parseFloat(getComputedStyle(txt).lineHeight) || 18, lines = Math.max(1, Math.round(txt.offsetHeight / lh)), c = Math.round(txt.textContent.length / lines), ok = c >= 45 && c <= 75;
        el.classList.toggle('fx-bad', !ok);
        o.textContent = '≈ ' + c + ' caractères par ligne : ' + (c < 45 ? 'trop court' : c > 75 ? 'trop long' : 'confortable');
      };
      r.addEventListener('input', upd);
      U.onResize(upd);
      upd();
    }
  });

  // Essayer des couples de polices sur un titre et un texte
  FX.register('font-pairing', {
    setup: function (el) {
      var P = [['Classique', 'Georgia, serif', 'system-ui, sans-serif'], ['Moderne', 'system-ui, sans-serif', 'Georgia, serif'], ['Machine', '"Courier New", monospace', 'system-ui, sans-serif'], ['Élégant', '"Palatino Linotype", Palatino, serif', '"Palatino Linotype", Palatino, serif']], h = el.querySelector('h3') || U.make('h3', '', el), p = el.querySelector('p') || U.make('p', '', el), bar = document.createElement('div'), o = U.make('small', '', el);
      bar.className = 'fx-fpr';
      el.insertBefore(bar, el.firstChild);
      P.forEach(function (x, i) {
        var b = U.make('button', '', bar);
        b.type = 'button'; b.textContent = x[0]; b.style.fontFamily = x[1];
        b.addEventListener('click', function () {
          bar.querySelectorAll('button').forEach(function (y) { y.setAttribute('aria-pressed', y === b); });
          [h, p].forEach(function (n) { n.classList.remove('fx-go'); void n.offsetWidth; n.classList.add('fx-go'); });
          h.style.fontFamily = x[1]; p.style.fontFamily = x[2];
          o.textContent = 'Titre : ' + x[1].split(',')[0].replace(/"/g, '') + ' · Texte : ' + x[2].split(',')[0].replace(/"/g, '');
        });
        if (!i) b.click();
      });
    }
  });

  // Un aperçu de page : format, marges et fond perdu
  FX.register('print-preview', {
    setup: function (el) {
      var F = { 'Poche': [110, 178], 'A5': [148, 210], 'Carré': [170, 170] };
      el.innerHTML = '<div class="fx-ppv-c"><div class="fx-ppv"><div class="fx-ppv-m"><b>Chapitre premier</b><p>Il pleuvait sur le port depuis trois jours, et personne ne savait plus très bien à quoi ressemblait le soleil.</p></div></div></div><div class="fx-ppv-b"></div><label><input type="checkbox"> Repères</label><small aria-live="polite"></small>';
      var pg = el.querySelector('.fx-ppv'), bar = el.querySelector('.fx-ppv-b'), s = el.querySelector('small');
      Object.keys(F).forEach(function (k, i) {
        var b = U.make('button', '', bar);
        b.type = 'button'; b.textContent = k;
        b.addEventListener('click', function () {
          bar.querySelectorAll('button').forEach(function (y) { y.setAttribute('aria-pressed', y === b); });
          var f = F[k], sc = 120 / Math.max(f[0], f[1]);
          pg.style.width = f[0] * sc + 'px'; pg.style.height = f[1] * sc + 'px';
          s.textContent = k + ' : ' + f[0] + ' × ' + f[1] + ' mm';
        });
        if (!i) b.click();
      });
      el.querySelector('input').addEventListener('change', function (e) { el.classList.toggle('fx-guides', e.target.checked); });
    }
  });

  // Un ISBN-13 vérifié et dessiné en code-barres
  FX.register('isbn-barcode', {
    entrance: true,
    setup: function (el) {
      var L = ['0001101', '0011001', '0010011', '0111101', '0100011', '0110001', '0101111', '0111011', '0110111', '0001011'], PAR = ['LLLLLL', 'LLGLGG', 'LLGGLG', 'LLGGGL', 'LGLLGG', 'LGGLLG', 'LGGGLL', 'LGLGLG', 'LGLGGL', 'LGGLGL'];
      var R = function (d) { return L[d].replace(/./g, function (c) { return c === '0' ? '1' : '0'; }); }, G = function (d) { return R(d).split('').reverse().join(''); };
      var key = function (s) { var t = 0; for (var i = 0; i < 12; i++) t += +s[i] * (i % 2 ? 3 : 1); return (10 - t % 10) % 10; };
      var base = (el.dataset.fxIsbn || '978200000123').replace(/\D/g, '');
      if (base.length === 12) base += key(base);
      el.innerHTML = '<svg viewBox="0 0 113 66" aria-hidden="true"></svg><form><input aria-label="ISBN-13" inputmode="numeric" value="' + base + '"><button>Vérifier</button></form><output aria-live="polite"></output>';
      var svg = el.querySelector('svg'), inp = el.querySelector('input'), o = el.querySelector('output');
      var draw = function (s) {
        var bits = '101', p = PAR[+s[0]];
        for (var i = 1; i < 7; i++) bits += p[i - 1] === 'L' ? L[+s[i]] : G(+s[i]);
        bits += '01010';
        for (i = 7; i < 13; i++) bits += R(+s[i]);
        bits += '101';
        var h = '', k = 0;
        bits.split('').forEach(function (b, x) { if (b === '1') { var g = x < 3 || (x >= 45 && x < 50) || x >= 92; h += '<rect x="' + (x + 9) + '" width="1" height="' + (g ? 56 : 50) + '" style="--fx-i:' + (k++) + '"/>'; } });
        h += '<text x="4" y="62">' + s[0] + '</text><text x="20" y="62">' + s.slice(1, 7) + '</text><text x="66" y="62">' + s.slice(7) + '</text>';
        svg.innerHTML = h;
      };
      var check = function () {
        var s = inp.value.replace(/\D/g, '');
        if (s.length !== 13) { o.textContent = 'Un ISBN-13 compte 13 chiffres.'; el.classList.add('fx-ko'); return; }
        var ok = key(s) === +s[12];
        el.classList.toggle('fx-ko', !ok);
        o.textContent = ok ? 'Clé de contrôle valide. ISBN d\'exemple, fictif.' : 'Clé de contrôle fausse : ' + key(s) + ' attendu.';
        if (ok) draw(s);
      };
      el.querySelector('form').addEventListener('submit', function (e) { e.preventDefault(); check(); });
      check();
    }
  });

  // Un défi de lecture : combien de livres cette année ?
  FX.register('reading-challenge', {
    setup: function (el) {
      var g = U.num(el, 'fxGoal', 24), n = U.num(el, 'fxRead', 17), box = U.make('div', 'fx-rch', el), p = U.make('p', '', el);
      p.setAttribute('aria-live', 'polite');
      var C = ['#8c2f39', '#2c5d63', '#c28b2c', '#3b3f6b', '#5d7a3a', '#7a4e8c'];
      for (var i = 0; i < g; i++) { var s = U.make('i', '', box); s.style.setProperty('--fx-c', C[i % C.length]); s.style.setProperty('--fx-i', i); }
      el._fxSet = function (v) {
        n = Math.max(0, Math.min(g, v));
        box.querySelectorAll('i').forEach(function (s, i) { s.classList.toggle('fx-on', i < n); });
        var d = new Date(), y = (d - new Date(d.getFullYear(), 0, 1)) / 31536e6, exp = Math.round(g * y);
        p.innerHTML = '<b>' + n + ' / ' + g + '</b> livres lus · ' + (n >= g ? 'Défi relevé !' : n >= exp ? 'en avance sur le rythme' : (exp - n) + ' de retard sur le rythme');
      };
      el._fxSet(n);
      box.addEventListener('click', function () { el._fxSet(n + 1); });
    },
    trigger: function (el) { el._fxSet(+el.querySelectorAll('.fx-on').length + 1); }
  });

  // Feuilleter un extrait du livre
  FX.register('excerpt-reveal', {
    setup: function (el) {
      var c = el.innerHTML, id = 'fxer' + Math.floor(U.rand(1e5, 1e6));
      el.innerHTML = '<button type="button" aria-expanded="false" aria-controls="' + id + '">Lire un extrait</button><div class="fx-erv" id="' + id + '"><div><div class="fx-erv-p">' + c + '</div></div></div>';
      var b = el.querySelector('button'), box = el.querySelector('.fx-erv');
      box.inert = true;
      b.addEventListener('click', function () { var o = b.getAttribute('aria-expanded') !== 'true'; b.setAttribute('aria-expanded', o); b.textContent = o ? 'Refermer l\'extrait' : 'Lire un extrait'; box.inert = !o; });
    }
  });

  // L'ordre de lecture d'une série, et le prochain tome
  FX.register('series-order', {
    setup: function (el) {
      var T = (el.dataset.fxItems || 'Le Port|La Brume|Les Phares|La Haute Mer|Le Retour').split('|'), r = U.num(el, 'fxRead', 2), ol = U.make('ol', '', el), p = U.make('p', '', el);
      p.setAttribute('aria-live', 'polite');
      var upd = function () {
        var B = ol.querySelectorAll('input'), nx = -1, n = 0;
        B.forEach(function (c, i) { if (c.checked) n++; else if (nx < 0) nx = i; });
        ol.querySelectorAll('li').forEach(function (li, i) { li.classList.toggle('fx-next', i === nx); });
        p.textContent = nx < 0 ? 'Série terminée !' : 'Prochain : tome ' + (nx + 1) + ', ' + T[nx];
      };
      T.forEach(function (t, i) { var li = U.make('li', '', ol); li.innerHTML = '<label><input type="checkbox"' + (i < r ? ' checked' : '') + '><b>' + (i + 1) + '</b><span>' + t + '</span></label>'; li.querySelector('input').addEventListener('change', upd); });
      upd();
    }
  });

  // Un prêt de bibliothèque : date de retour et prolongation
  FX.register('library-due', {
    setup: function (el) {
      var t = el.dataset.fxTitle || 'Les Marées lentes', days = U.num(el, 'fxDays', 3), max = U.num(el, 'fxRenew', 2), used = 0, due = new Date(Date.now() + days * 864e5);
      el.innerHTML = '<b>' + t + '</b><div class="fx-ldu"><i></i></div><p aria-live="polite"></p><button type="button">Prolonger de 14 jours</button>';
      var p = el.querySelector('p'), b = el.querySelector('button');
      var upd = function () {
        var d = Math.ceil((due - Date.now()) / 864e5);
        el.dataset.fxState = d < 0 ? 'late' : d <= 3 ? 'soon' : 'ok';
        el.style.setProperty('--fx-q', Math.max(0, Math.min(1, d / 28)));
        p.textContent = (d < 0 ? 'En retard de ' + -d + ' jour' + (d < -1 ? 's' : '') : 'À rendre le ' + due.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' }) + ' (dans ' + d + ' jour' + (d > 1 ? 's' : '') + ')') + ' · prolongations : ' + used + '/' + max;
        b.disabled = used >= max || d < 0;
      };
      b.addEventListener('click', function () { used++; due = new Date(+due + 14 * 864e5); upd(); });
      upd();
    }
  });

  // Un ruban de signet qui descend sur la page
  FX.register('bookmark-ribbon', {
    setup: function (el) {
      var pg = el.dataset.fxPage || '128', b = document.createElement('button'), o = U.make('small', '', el);
      b.type = 'button'; b.className = 'fx-bkr'; b.setAttribute('aria-pressed', 'false'); b.setAttribute('aria-label', 'Marquer la page ' + pg);
      el.insertBefore(b, el.firstChild);
      o.setAttribute('aria-live', 'polite');
      o.textContent = 'Page ' + pg;
      el._fxMark = function () { var on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); o.textContent = on ? 'Page ' + pg + ' marquée' : 'Page ' + pg; };
      b.addEventListener('click', el._fxMark);
    },
    trigger: function (el) { el._fxMark(); }
  });

  // Des corrections d'épreuves, appliquées d'un clic
  FX.register('proof-marks', {
    entrance: true,
    setup: function (el) {
      var t = el.dataset.fxText || 'Le bateau [partis|partit] à l\'heure, malgré la pluie [qui tombait|] et le vent [du nort|du nord].', n = 0;
      var h = t.replace(/\[([^|\]]*)\|([^\]]*)\]/g, function (m, a, b) { n++; return '<span class="fx-prm" style="--fx-i:' + n + '"><del>' + a + '</del><ins>' + (b || '') + '</ins></span>'; });
      el.innerHTML = '<p>' + h + '</p><button type="button" aria-pressed="false">Appliquer les ' + n + ' corrections</button>';
      var b = el.querySelector('button');
      b.addEventListener('click', function () { var on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); el.classList.toggle('fx-done', on); b.textContent = on ? 'Revoir les corrections' : 'Appliquer les ' + n + ' corrections'; });
    }
  });

  // Un texte découpé en pages, comme dans une liseuse
  FX.register('ebook-pages', {
    setup: function (el) {
      var c = el.innerHTML;
      el.innerHTML = '<div class="fx-ebk" tabindex="0" aria-label="Texte paginé, flèches pour tourner les pages"><div class="fx-ebk-t">' + c + '</div></div><nav><button type="button" aria-label="Page précédente">‹</button><span aria-live="polite"></span><button type="button" aria-label="Page suivante">›</button></nav>';
      var v = el.querySelector('.fx-ebk'), t = el.querySelector('.fx-ebk-t'), s = el.querySelector('span'), B = el.querySelectorAll('nav button'), k = 0, n = 1, gap = 20;
      var lay = function () {
        var w = v.clientWidth;
        t.style.columnWidth = w + 'px'; t.style.columnGap = gap + 'px';
        n = Math.max(1, Math.round((t.scrollWidth + gap) / (w + gap)));
        go(Math.min(k, n - 1));
      };
      var go = function (i) {
        k = Math.max(0, Math.min(n - 1, i));
        t.style.transform = 'translateX(' + -k * (v.clientWidth + gap) + 'px)';
        s.textContent = 'Page ' + (k + 1) + ' / ' + n;
        B[0].disabled = !k; B[1].disabled = k >= n - 1;
      };
      B[0].addEventListener('click', function () { go(k - 1); });
      B[1].addEventListener('click', function () { go(k + 1); });
      v.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') go(k + 1); if (e.key === 'ArrowLeft') go(k - 1); });
      U.onResize(lay);
      lay();
    }
  });

  // Composer une couverture en direct
  FX.register('cover-maker', {
    setup: function (el) {
      var S = { Vagues: ['#1f4e79', 'radial-gradient(circle at 50% 120%, #ffffff33 30%, transparent 31%) 0 0 / 30px 18px'], Rayures: ['#8c2f39', 'repeating-linear-gradient(-45deg, #ffffff22 0 6px, transparent 6px 14px)'], Soleil: ['#c28b2c', 'radial-gradient(circle at 70% 30%, #fff6 0 18%, transparent 19%)'] };
      el.innerHTML = '<div class="fx-cvm"><b></b><small></small></div><div class="fx-cvm-f"><input aria-label="Titre" value="' + (el.dataset.fxTitle || 'Les Marées lentes') + '"><input aria-label="Auteur" value="' + (el.dataset.fxAuthor || 'Camille Orsel') + '"><div role="group" aria-label="Style"></div></div>';
      var cv = el.querySelector('.fx-cvm'), I = el.querySelectorAll('input'), g = el.querySelector('[role=group]');
      var txt = function () { cv.querySelector('b').textContent = I[0].value || 'Sans titre'; cv.querySelector('small').textContent = I[1].value; };
      Object.keys(S).forEach(function (k, i) {
        var b = U.make('button', '', g);
        b.type = 'button'; b.textContent = k;
        b.addEventListener('click', function () {
          g.querySelectorAll('button').forEach(function (y) { y.setAttribute('aria-pressed', y === b); });
          cv.style.background = S[k][1] + ', ' + S[k][0];
          cv.classList.remove('fx-go'); void cv.offsetWidth; cv.classList.add('fx-go');
        });
        if (!i) b.click();
      });
      I.forEach(function (x) { x.addEventListener('input', txt); });
      txt();
    }
  });

  // Une dédicace qui s'écrit à la plume
  FX.register('dedication-ink', {
    entrance: true,
    setup: function (el) {
      var L = (el.dataset.fxText || 'Pour Lou,|en souvenir du phare.|Camille').split('|');
      el.setAttribute('role', 'img');
      el.setAttribute('aria-label', 'Dédicace : ' + L.join(' '));
      el.innerHTML = '<svg viewBox="0 0 200 ' + (L.length * 30 + 6) + '" aria-hidden="true">' + L.map(function (l, i) { return '<text x="' + (i === L.length - 1 ? 190 : 10) + '" y="' + (i * 30 + 26) + '" style="--fx-i:' + i + '"' + (i === L.length - 1 ? ' text-anchor="end"' : '') + '>' + l + '</text>'; }).join('') + '</svg>';
    }
  });

  // Une pile de livres qui se forme à l'arrivée
  FX.register('book-stack', {
    entrance: true,
    setup: function (el) {
      var B = (el.dataset.fxItems || 'Les Marées lentes:#1f4e79|Sel et cendre:#8c2f39|Archipel:#c28b2c|La Halte:#5d7a3a|Nuit de mars:#3b3f6b').split('|').map(function (r) { return r.split(':'); }), n = B.length;
      el.innerHTML = '<ul aria-label="Nouveautés">' + B.map(function (b, i) { return '<li style="--fx-c:' + b[1] + ';--fx-i:' + (n - 1 - i) + ';--fx-r:' + U.rand(-4, 4).toFixed(1) + 'deg;--fx-x:' + U.rand(-10, 10).toFixed(0) + 'px;width:' + U.rand(130, 170).toFixed(0) + 'px">' + b[0] + '</li>'; }).join('') + '</ul>';
    }
  });

  // La parution d'un livre : jours restants et alerte
  FX.register('release-date', {
    setup: function (el) {
      var at = el.dataset.fxDate ? new Date(el.dataset.fxDate) : new Date(Date.now() + U.num(el, 'fxDays', 40) * 864e5), t = el.dataset.fxTitle || 'La Haute Mer', d = Math.max(0, Math.ceil((at - Date.now()) / 864e5));
      el.innerHTML = '<div class="fx-rld"><b>' + d + '</b><small>jour' + (d > 1 ? 's' : '') + '</small></div><div><strong>' + t + '</strong><span>Parution le ' + at.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) + ' (fictive)</span><button type="button" aria-pressed="false">M\'avertir à la sortie</button></div>';
      var b = el.querySelector('button');
      b.addEventListener('click', function () { var on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); b.textContent = on ? 'Alerte activée ✓' : 'M\'avertir à la sortie'; el.dispatchEvent(new CustomEvent('fx:notify', { bubbles: true, detail: { title: t, on: on } })); });
    }
  });

  // Basculer entre l'original et la traduction
  FX.register('translation-swap', {
    setup: function (el) {
      var A = [el.dataset.fxOriginal || 'The tide came in slowly, and the harbour lights went on one by one.', el.dataset.fxLangA || 'en', 'Original'], B = [el.dataset.fxTranslation || 'La marée montait lentement, et les lumières du port s\'allumaient une à une.', el.dataset.fxLangB || 'fr', 'Traduction'], k = 1;
      el.innerHTML = '<div class="fx-tsw"><p></p></div><button type="button"></button>';
      var p = el.querySelector('p'), b = el.querySelector('button'), box = el.querySelector('.fx-tsw');
      var show = function () { var x = k ? B : A, y = k ? A : B; p.textContent = x[0]; p.lang = x[1]; box.dataset.tag = x[2]; b.textContent = 'Voir ' + y[2].toLowerCase(); };
      b.addEventListener('click', function () { box.classList.add('fx-flip'); setTimeout(function () { k = 1 - k; show(); box.classList.remove('fx-flip'); }, U.reduced ? 0 : 200); });
      show();
    }
  });

  // L'achevé d'imprimer d'un livre, ligne après ligne
  FX.register('colophon-card', {
    entrance: true,
    setup: function (el) {
      var L = (el.dataset.fxItems || 'Composé en Georgia|Papier Munken 90 g|Achevé d\'imprimer en mars 2027|par un imprimeur fictif|Dépôt légal : avril 2027').split('|');
      el.innerHTML = '<p class="fx-cpc-o" aria-hidden="true">❦</p>' + L.map(function (l, i) { return '<p style="--fx-i:' + i + '">' + l + '</p>'; }).join('');
    }
  });
})(window.FX);
