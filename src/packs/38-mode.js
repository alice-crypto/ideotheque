/* Pack 38 — Mode */
(function (FX) {
  'use strict';
  var U = FX.util;

  // Deux mesures, et la taille qui convient
  FX.register('size-finder', {
    setup: function (el) {
      var T = (el.dataset.fxItems || 'XS:82:66|S:88:72|M:96:80|L:104:88|XL:112:96').split('|').map(function (r) { var p = r.split(':'); return [p[0], +p[1], +p[2]]; });
      el.innerHTML = '<label>Poitrine <b data-a></b><input data-k="a" type="range" min="76" max="120" value="92"></label><label>Taille <b data-b></b><input data-k="b" type="range" min="60" max="104" value="78"></label><div class="fx-szf" aria-hidden="true">' + T.map(function (t) { return '<i>' + t[0] + '</i>'; }).join('') + '</div><output aria-live="polite"></output>';
      var o = el.querySelector('output'), I = el.querySelectorAll('.fx-szf i');
      var go = function () {
        var a = +el.querySelector('[data-k=a]').value, b = +el.querySelector('[data-k=b]').value, k = T.findIndex(function (t) { return a <= t[1] && b <= t[2]; });
        if (k < 0) k = T.length - 1;
        el.querySelector('[data-a]').textContent = a + ' cm'; el.querySelector('[data-b]').textContent = b + ' cm';
        I.forEach(function (x, i) { x.classList.toggle('fx-on', i === k); });
        o.innerHTML = 'Votre taille : <b>' + T[k][0] + '</b>';
      };
      el.addEventListener('input', go);
      go();
    }
  });

  // Un coloris choisi, et les tailles encore disponibles
  FX.register('swatch-stock', {
    setup: function (el) {
      var C = JSON.parse(el.dataset.fxData || '{"Encre":["#1d2b4f",[1,1,0,1,1]],"Brique":["#b4472c",[0,1,1,1,0]],"Sauge":["#8aa58a",[1,1,1,0,0]]}'), S = ['XS', 'S', 'M', 'L', 'XL'];
      el.innerHTML = '<div class="fx-ss3" aria-hidden="true"></div><div class="fx-ss3-c" role="radiogroup" aria-label="Coloris"></div><div class="fx-ss3-s"></div><output aria-live="polite"></output>';
      var sw = el.querySelector('.fx-ss3'), cc = el.querySelector('.fx-ss3-c'), ss = el.querySelector('.fx-ss3-s'), o = el.querySelector('output');
      S.forEach(function (s) { var b = U.make('button', '', ss); b.type = 'button'; b.textContent = s; b.addEventListener('click', function () { ss.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); o.textContent = 'Taille ' + s + ' sélectionnée'; }); });
      Object.keys(C).forEach(function (k, i) {
        var b = U.make('button', '', cc);
        b.type = 'button'; b.setAttribute('role', 'radio'); b.setAttribute('aria-label', k); b.style.background = C[k][0];
        b.addEventListener('click', function () {
          cc.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-checked', x === b); });
          sw.style.background = C[k][0];
          var n = 0;
          ss.querySelectorAll('button').forEach(function (x, j) { x.disabled = !C[k][1][j]; x.setAttribute('aria-pressed', 'false'); if (C[k][1][j]) n++; });
          o.textContent = k + ' : ' + n + ' tailles disponibles';
        });
        if (!i) b.click();
      });
    }
  });

  // Un tissage dessiné fil par fil : toile, sergé ou chevron
  FX.register('fabric-weave', {
    setup: function (el) {
      var c = U.make('canvas', '', el), f = U.make('div', 'fx-fw2', el), a = el.dataset.fxWarp || '#2a3a5c', b = el.dataset.fxWeft || '#d8cbb0';
      c.setAttribute('role', 'img');
      var draw = function (k) {
        var n = 18, s = 8, x = c.getContext('2d');
        c.width = c.height = n * s;
        for (var i = 0; i < n; i++) for (var j = 0; j < n; j++) {
          var up = k === 'Toile' ? (i + j) % 2 : k === 'Sergé' ? (i + j) % 4 < 2 : ((Math.floor(i / 4) % 2 ? i + j : i - j) % 4 + 4) % 4 < 2;
          x.fillStyle = up ? a : b; x.fillRect(i * s, j * s, s, s);
          x.fillStyle = up ? '#ffffff22' : '#00000022'; x.fillRect(i * s + (up ? 1 : 0), j * s + (up ? 0 : 1), up ? 2 : s, up ? s : 2);
        }
        c.setAttribute('aria-label', 'Armure ' + k.toLowerCase());
      };
      ['Toile', 'Sergé', 'Chevron'].forEach(function (k, i) {
        var t = U.make('button', '', f);
        t.type = 'button'; t.textContent = k; t.setAttribute('aria-pressed', !i);
        t.addEventListener('click', function () { f.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === t); }); draw(k); });
      });
      draw('Toile');
    }
  });

  // Composer une tenue : on fait défiler le haut et le bas
  FX.register('outfit-mix', {
    setup: function (el) {
      var H = (el.dataset.fxTops || 'Chemise:#e9e4d6:49|Pull:#b4472c:69|Veste:#1d2b4f:119').split('|').map(function (r) { return r.split(':'); }), B = (el.dataset.fxBottoms || 'Jean:#3c5a86:79|Pantalon:#3a3a3a:89|Jupe:#8aa58a:59').split('|').map(function (r) { return r.split(':'); }), h = 0, b = 0;
      el.innerHTML = '<div class="fx-om"><button type="button" aria-label="Haut précédent">‹</button><i class="t"></i><button type="button" aria-label="Haut suivant">›</button><button type="button" aria-label="Bas précédent">‹</button><i class="b"></i><button type="button" aria-label="Bas suivant">›</button></div><output aria-live="polite"></output>';
      var t = el.querySelector('.t'), d = el.querySelector('.b'), o = el.querySelector('output'), Bt = el.querySelectorAll('button');
      var show = function (w) {
        t.style.background = H[h][1]; d.style.background = B[b][1];
        [t, d][w === 'b' ? 1 : 0].classList.remove('fx-go'); void t.offsetWidth; [t, d][w === 'b' ? 1 : 0].classList.add('fx-go');
        o.innerHTML = H[h][0] + ' et ' + B[b][0].toLowerCase() + ' · <b>' + (+H[h][2] + +B[b][2]) + ' €</b>';
      };
      Bt[0].addEventListener('click', function () { h = (h + H.length - 1) % H.length; show('h'); });
      Bt[1].addEventListener('click', function () { h = (h + 1) % H.length; show('h'); });
      Bt[2].addEventListener('click', function () { b = (b + B.length - 1) % B.length; show('b'); });
      Bt[3].addEventListener('click', function () { b = (b + 1) % B.length; show('b'); });
      show();
    }
  });

  // La même pièce en trois coupes : ajustée, droite, ample
  FX.register('fit-silhouette', {
    setup: function (el) {
      var F = [['Ajustée', .82, 'Près du corps'], ['Droite', 1, 'Tombe tout droit'], ['Ample', 1.22, 'Laisse de l\'aisance']];
      el.innerHTML = '<div class="fx-fs2" aria-hidden="true"><u></u><i></i></div><div class="fx-fs2-b" role="radiogroup" aria-label="Coupe"></div><output aria-live="polite"></output>';
      var g = el.querySelector('.fx-fs2-b'), o = el.querySelector('output');
      F.forEach(function (f, i) {
        var b = U.make('button', '', g);
        b.type = 'button'; b.setAttribute('role', 'radio'); b.textContent = f[0];
        b.addEventListener('click', function () { g.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-checked', x === b); }); el.style.setProperty('--fx-q', f[1]); o.textContent = f[2]; });
        if (i === 1) b.click();
      });
    }
  });

  // Les symboles d'entretien d'un vêtement, enfin traduits
  FX.register('care-labels', {
    setup: function (el) {
      var S = (el.dataset.fxItems || 'wash30|noBleach|iron1|noDry|dryClean').split('|'), D = { wash30: ['Lavage à 30 °C', '<path d="M4 8h24l-3 16H7Z"/><text x="16" y="21">30</text>'], noBleach: ['Pas d\'eau de Javel', '<path d="M16 5 29 27H3Z"/><path d="M6 6 26 28M26 6 6 28"/>'], iron1: ['Repassage doux', '<path d="M4 24h24c0-8-4-12-12-12H9L4 24Z"/><circle cx="16" cy="19" r="1.5"/>'], noDry: ['Pas de sèche-linge', '<rect x="5" y="5" width="22" height="22"/><circle cx="16" cy="16" r="8"/><path d="M5 5 27 27M27 5 5 27"/>'], dryClean: ['Nettoyage à sec', '<circle cx="16" cy="16" r="11"/><text x="16" y="21">P</text>'] };
      var ul = U.make('ul', '', el), o = U.make('output', '', el);
      o.setAttribute('aria-live', 'polite');
      o.textContent = 'Touchez un symbole';
      S.forEach(function (k) {
        var d = D[k];
        if (!d) return;
        var b = U.make('button', '', U.make('li', '', ul));
        b.type = 'button'; b.setAttribute('aria-label', d[0]);
        b.innerHTML = '<svg viewBox="0 0 32 32" aria-hidden="true">' + d[1] + '</svg>';
        var say = function () { o.textContent = d[0]; };
        b.addEventListener('mouseenter', say); b.addEventListener('focus', say); b.addEventListener('click', say);
      });
    }
  });

  // Un portant : les cintres se balancent quand on les frôle
  FX.register('hanger-swing', {
    setup: function (el) {
      var C = (el.dataset.fxItems || '#1d2b4f|#b4472c|#e9e4d6|#8aa58a|#d6a23a').split('|'), box = U.make('div', 'fx-hs2', el), H = [], lx = null;
      box.setAttribute('aria-hidden', 'true');
      C.forEach(function (c) { var h = U.make('i', '', box); h.style.setProperty('--fx-c', c); H.push({ e: h, a: 0, v: 0 }); });
      box.addEventListener('pointermove', function (e) {
        var dx = lx === null ? 0 : e.clientX - lx;
        lx = e.clientX;
        H.forEach(function (h) { var r = h.e.getBoundingClientRect(); if (Math.abs(e.clientX - (r.left + r.width / 2)) < r.width / 2) h.v += dx * .6; });
      });
      box.addEventListener('pointerleave', function () { lx = null; });
      el._fxH = H;
    },
    tick: function (el, dt) {
      if (U.reduced) return;
      el._fxH.forEach(function (h) { h.v += (-h.a * 40 - h.v * 3) * dt; h.a = U.clamp(h.a + h.v * dt * 10, -25, 25); h.e.style.transform = 'rotate(' + h.a.toFixed(2) + 'deg)'; });
    }
  });

  // Une étiquette de prix qui se balance, avec l'ancien prix barré
  FX.register('price-tag-swing', {
    entrance: true,
    setup: function (el) {
      var a = U.num(el, 'fxWas', 89), b = U.num(el, 'fxNow', 59), pc = Math.round((1 - b / a) * 100);
      el.setAttribute('role', 'img');
      el.setAttribute('aria-label', 'Prix ' + b + ' euros au lieu de ' + a + ', moins ' + pc + ' pour cent');
      el.innerHTML = '<i class="fx-pt2-s" aria-hidden="true"></i><div class="fx-pt2" aria-hidden="true"><s>' + a + ' €</s><b>' + b + ' €</b><small>−' + pc + ' %</small></div>';
    }
  });

  // Un titre souligné par une couture qui se fait point par point
  FX.register('stitch-underline', {
    entrance: true,
    setup: function (el) {
      var n = U.make('i', 'fx-su-n', el);
      n.setAttribute('aria-hidden', 'true');
      U.ensurePositioned(el);
    }
  });

  // Une sortie de collection : le compte à rebours, puis le bouton
  FX.register('drop-countdown', {
    setup: function (el) {
      var at = el.dataset.fxDate ? new Date(el.dataset.fxDate) : new Date(Date.now() + 86400000 * 2.4), U2 = ['j', 'h', 'min', 's'];
      el.innerHTML = '<div class="fx-dc2" role="timer">' + U2.map(function (u) { return '<span><b>00</b><small>' + u + '</small></span>'; }).join('') + '</div><a class="fx-dc2-a" href="' + (el.dataset.fxHref || '#') + '" hidden>' + (el.dataset.fxLabel || 'Découvrir la collection') + '</a>';
      var B = el.querySelectorAll('.fx-dc2 b'), a = el.querySelector('a');
      var go = function () {
        var s = Math.max(0, Math.floor((at - Date.now()) / 1000)), V = [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60];
        B.forEach(function (b, i) { var t = String(V[i]).padStart(2, '0'); if (b.textContent !== t) { b.textContent = t; b.classList.remove('fx-go'); void b.offsetWidth; b.classList.add('fx-go'); } });
        if (!s) { el.classList.add('fx-live'); a.hidden = false; clearInterval(iv); }
      };
      var iv = setInterval(go, 1000);
      go();
    }
  });

  // Le vrai prix d'un vêtement : divisé par le nombre de fois où on le porte
  FX.register('cost-per-wear', {
    setup: function (el) {
      var A = [U.num(el, 'fxPriceA', 25), 'Pièce bon marché', 10], B = [U.num(el, 'fxPriceB', 140), 'Pièce durable', 0];
      el.innerHTML = '<label>Portée par mois <b></b><input type="range" min="1" max="12"></label><ul><li><span>' + A[1] + ' (' + A[0] + ' €)</span><b data-a></b></li><li><span>' + B[1] + ' (' + B[0] + ' €)</span><b data-b></b></li></ul><output aria-live="polite"></output><small>Hypothèse fictive : 10 mois pour l\'une, 5 ans pour l\'autre.</small>';
      var r = el.querySelector('input'), o = el.querySelector('output');
      r.value = U.num(el, 'fxPerMonth', 4);
      var go = function () {
        var m = +r.value, a = A[0] / (m * 10), b = B[0] / (m * 60), f = function (v) { return v.toFixed(2).replace('.', ',') + ' €'; };
        el.querySelector('label b').textContent = m + ' fois';
        el.querySelector('[data-a]').textContent = f(a); el.querySelector('[data-b]').textContent = f(b);
        o.innerHTML = b < a ? '<b>La pièce durable</b> revient moins cher par port' : '<b>La pièce bon marché</b> reste moins chère ici';
      };
      r.addEventListener('input', go);
      go();
    }
  });

  // Une bobine qui se déroule en attendant
  FX.register('thread-spool', {
    setup: function (el) {
      el.setAttribute('role', 'status');
      el.setAttribute('aria-label', el.dataset.fxLabel || 'Chargement');
      el.innerHTML = '<div class="fx-sp3" aria-hidden="true"><i class="b"><u></u></i><svg viewBox="0 0 100 40"><path pathLength="1" d="M8 20C22 4 34 36 50 20S78 4 96 20"/></svg></div>';
    }
  });

  // La composition d'un tissu, en bande colorée
  FX.register('fiber-composition', {
    entrance: true,
    setup: function (el) {
      var F = (el.dataset.fxItems || 'Coton biologique:72:n|Lin:20:n|Élasthanne:8:s').split('|').map(function (r) { var p = r.split(':'); return [p[0], +p[1], p[2]]; }), nat = F.filter(function (f) { return f[2] === 'n'; }).reduce(function (a, b) { return a + b[1]; }, 0), C = ['#d9c7a2', '#9fb48e', '#7d8ab0', '#c08a76'];
      el.innerHTML = '<div class="fx-fc2" aria-hidden="true">' + F.map(function (f, i) { return '<i style="flex:' + f[1] + ' 1 0;background:' + C[i % 4] + ';--fx-i:' + i + '"></i>'; }).join('') + '</div><ul>' + F.map(function (f, i) { return '<li><i style="background:' + C[i % 4] + '"></i>' + f[1] + ' % ' + f[0] + '</li>'; }).join('') + '</ul><p>' + nat + ' % de fibres naturelles</p>';
    }
  });

  // Une palette de vêtements selon son sous-ton
  FX.register('color-season', {
    setup: function (el) {
      var P = { Chaud: ['#c2662d', '#d9a23a', '#7a8b3a', '#8b4a2b', '#e8c99a'], Froid: ['#2b4a8b', '#8a2d5c', '#3b7d7a', '#5a5f9a', '#e5e7ef'], Neutre: ['#6b6f74', '#a15a5a', '#4d7a6b', '#c9b49b', '#2c3448'] };
      el.innerHTML = '<div class="fx-cs4" role="radiogroup" aria-label="Sous-ton"></div><div class="fx-cs4-p" aria-hidden="true"></div><output aria-live="polite"></output>';
      var g = el.querySelector('.fx-cs4'), p = el.querySelector('.fx-cs4-p'), o = el.querySelector('output');
      Object.keys(P).forEach(function (k, i) {
        var b = U.make('button', '', g);
        b.type = 'button'; b.setAttribute('role', 'radio'); b.textContent = k;
        b.addEventListener('click', function () {
          g.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-checked', x === b); });
          p.innerHTML = P[k].map(function (c, j) { return '<i style="background:' + c + ';--fx-i:' + j + '"></i>'; }).join('');
          o.textContent = 'Palette pour un sous-ton ' + k.toLowerCase();
        });
        if (!i) b.click();
      });
    }
  });

  // Choisir un imprimé et ses couleurs, sur un tissu qui se met à jour
  FX.register('pattern-mixer', {
    setup: function (el) {
      el.innerHTML = '<div class="fx-pmx" role="img" aria-label="Aperçu de l\'imprimé"></div><div class="fx-pmx-b"></div><label>Couleurs <input type="color" value="#1d2b4f" aria-label="Couleur du motif"><input type="color" value="#efe6d2" aria-label="Couleur du fond"></label>';
      var v = el.querySelector('.fx-pmx'), f = el.querySelector('.fx-pmx-b'), I = el.querySelectorAll('input'), k = 'Rayures';
      var draw = function () {
        var a = I[0].value, b = I[1].value, P = { Rayures: 'repeating-linear-gradient(90deg,' + a + ' 0 6px,' + b + ' 6px 14px)', Carreaux: 'repeating-linear-gradient(0deg,' + a + '99 0 8px,transparent 8px 16px),repeating-linear-gradient(90deg,' + a + '99 0 8px,' + b + ' 8px 16px)', Pois: 'radial-gradient(circle 3px,' + a + ' 98%,transparent) 0 0/14px 14px,' + b };
        v.style.background = P[k];
        v.setAttribute('aria-label', 'Imprimé ' + k.toLowerCase());
      };
      ['Rayures', 'Carreaux', 'Pois'].forEach(function (n, i) {
        var b = U.make('button', '', f);
        b.type = 'button'; b.textContent = n; b.setAttribute('aria-pressed', !i);
        b.addEventListener('click', function () { k = n; f.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); draw(); });
      });
      el.addEventListener('input', draw);
      draw();
    }
  });

  // Une barre de progression cousue, point par point
  FX.register('stitch-progress', {
    setup: function (el) {
      var v = U.num(el, 'fxValue', 62), n = 30, row = U.make('div', 'fx-stp', el), o = U.make('span', '', el);
      el.setAttribute('role', 'progressbar'); el.setAttribute('aria-valuemin', 0); el.setAttribute('aria-valuemax', 100); el.setAttribute('aria-valuenow', v);
      el.setAttribute('aria-label', el.dataset.fxLabel || 'Avancement de la fabrication');
      row.setAttribute('aria-hidden', 'true');
      for (var i = 0; i < n; i++) { var s = U.make('i', i / n * 100 < v ? 'fx-on' : '', row); s.style.setProperty('--fx-i', i); }
      o.textContent = v + ' %';
    }
  });

  // Une longueur de pied, et sa pointure dans chaque système
  FX.register('shoe-size-convert', {
    setup: function (el) {
      el.innerHTML = '<label>Longueur du pied <b></b><input type="range" min="21" max="31" step=".5"></label><div class="fx-ssc" aria-hidden="true"><i></i></div><dl><div><dt>EU</dt><dd data-eu></dd></div><div><dt>UK</dt><dd data-uk></dd></div><div><dt>US homme</dt><dd data-us></dd></div></dl><small>Approximations : chaque marque a ses formes.</small>';
      var r = el.querySelector('input');
      r.value = U.num(el, 'fxCm', 26);
      var go = function () {
        var cm = +r.value, eu = Math.round((cm + 1.5) * 1.5), uk = Math.round((eu - 33.5) * 2) / 2 - .5, us = uk + 1;
        el.querySelector('label b').textContent = String(cm).replace('.', ',') + ' cm';
        el.style.setProperty('--fx-q', (cm - 21) / 10);
        el.querySelector('[data-eu]').textContent = eu;
        el.querySelector('[data-uk]').textContent = String(uk).replace('.', ',');
        el.querySelector('[data-us]').textContent = String(us).replace('.', ',');
      };
      r.addEventListener('input', go);
      go();
    }
  });

  // Un t-shirt qui se plie en trois gestes
  FX.register('tshirt-fold', {
    entrance: true,
    setup: function (el) {
      var t = el.innerHTML;
      el.innerHTML = '<div class="fx-tf2" aria-hidden="true"><i class="c"></i><i class="l"></i><i class="r"></i><i class="b"></i></div><div class="fx-tf2-t">' + t + '</div>';
    }
  });

  // Plus on en prend, plus la remise monte : les paliers s'allument
  FX.register('discount-tiers', {
    setup: function (el) {
      var T = (el.dataset.fxItems || '2:10|3:15|5:25').split('|').map(function (r) { return r.split(':').map(Number); }), P = U.num(el, 'fxPrice', 30), n = 1;
      el.innerHTML = '<div class="fx-dt"><button type="button" aria-label="Moins">−</button><b></b><button type="button" aria-label="Plus">+</button></div><ol></ol><output aria-live="polite"></output>';
      var ol = el.querySelector('ol'), o = el.querySelector('output'), B = el.querySelectorAll('button');
      T.forEach(function (t) { U.make('li', '', ol).textContent = t[0] + ' et + : −' + t[1] + ' %'; });
      var go = function () {
        var k = -1;
        T.forEach(function (t, i) { if (n >= t[0]) k = i; });
        Array.prototype.forEach.call(ol.children, function (li, i) { li.classList.toggle('fx-on', i <= k); li.classList.toggle('fx-cur', i === k); });
        var pc = k >= 0 ? T[k][1] : 0, tot = n * P * (1 - pc / 100), next = T[k + 1];
        el.querySelector('.fx-dt b').textContent = n + ' article' + (n > 1 ? 's' : '');
        o.innerHTML = '<b>' + tot.toFixed(2).replace('.', ',') + ' €</b>' + (next ? ' · encore ' + (next[0] - n) + ' pour −' + next[1] + ' %' : '');
      };
      B[0].addEventListener('click', function () { n = Math.max(1, n - 1); go(); });
      B[1].addEventListener('click', function () { n = Math.min(20, n + 1); go(); });
      go();
    }
  });

  // Régler la longueur d'un pantalon avant l'ourlet
  FX.register('hem-length', {
    setup: function (el) {
      el.innerHTML = '<div class="fx-hl2" aria-hidden="true"><i></i><u></u></div><label>Entrejambe <b></b><input type="range" min="68" max="90"></label><output aria-live="polite"></output>';
      var r = el.querySelector('input'), o = el.querySelector('output'), base = U.num(el, 'fxRaw', 92);
      r.value = U.num(el, 'fxCm', 80);
      var go = function () {
        var v = +r.value, cut = base - v;
        el.querySelector('label b').textContent = v + ' cm';
        el.style.setProperty('--fx-q', (v - 60) / 40);
        o.textContent = 'On raccourcit de ' + cut + ' cm · ourlet à ' + (cut > 10 ? 18 : 12) + ' € (exemple)';
      };
      r.addEventListener('input', go);
      go();
    }
  });

  // Un tricot qui se monte rang par rang, avec un petit motif
  FX.register('knit-rows', {
    entrance: true,
    setup: function (el) {
      var R = U.num(el, 'fxRows', 8), C = U.num(el, 'fxCols', 14), box = U.make('div', 'fx-kn', el);
      box.setAttribute('aria-hidden', 'true');
      box.style.setProperty('--fx-c', C);
      for (var y = 0; y < R; y++) for (var x = 0; x < C; x++) {
        var m = U.make('i', ((y === 3 || y === 4) && (x + y) % 4 < 2) || y === 1 || y === R - 2 ? 'fx-k' : '', box);
        m.style.setProperty('--fx-i', (R - 1 - y) * C + (y % 2 ? C - x : x));
      }
      if (el.dataset.fxText) U.make('p', '', el).textContent = el.dataset.fxText;
    }
  });

  // Un lookbook à double page qui se tourne
  FX.register('lookbook-split', {
    setup: function (el) {
      var P = (el.dataset.fxItems || 'assets/dune.svg:assets/bloom.svg:Été, lin naturel|assets/wave.svg:assets/orbit.svg:Automne, laine bouillie|assets/city.svg:assets/prism.svg:Hiver, soirée').split('|').map(function (r) { return r.split(':'); }), n = 0;
      el.innerHTML = '<div class="fx-lk"><img alt=""><img alt=""></div><div class="fx-lk-b"><button type="button" aria-label="Page précédente">‹</button><span aria-live="polite"></span><button type="button" aria-label="Page suivante">›</button></div>';
      var I = el.querySelectorAll('img'), s = el.querySelector('span'), B = el.querySelectorAll('button'), box = el.querySelector('.fx-lk');
      var show = function () {
        I[0].src = P[n][0]; I[1].src = P[n][1];
        I[0].alt = P[n][2] + ', page gauche'; I[1].alt = P[n][2] + ', page droite';
        s.textContent = (n + 1) + ' / ' + P.length + ' · ' + P[n][2];
        box.classList.remove('fx-go'); void box.offsetWidth; box.classList.add('fx-go');
      };
      B[0].addEventListener('click', function () { n = (n + P.length - 1) % P.length; show(); });
      B[1].addEventListener('click', function () { n = (n + 1) % P.length; show(); });
      show();
    }
  });

  // Des silhouettes qui défilent sur un podium
  FX.register('runway-walk', {
    setup: function (el) {
      var C = (el.dataset.fxItems || '#1d2b4f|#b4472c|#e9e4d6|#8aa58a').split('|'), box = U.make('div', 'fx-rw2', el);
      box.setAttribute('aria-hidden', 'true');
      C.forEach(function (c, i) { var s = U.make('i', '', box); s.style.setProperty('--fx-c', c); s.style.setProperty('--fx-d', -i * (8 / C.length) + 's'); });
    }
  });

  // Un bouton qui se coud quand on le presse
  FX.register('button-sew', {
    setup: function (el) {
      var l = el.textContent.trim() || 'Valider';
      el.innerHTML = '<span class="fx-bs2" aria-hidden="true"><svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="17"/><circle class="h" cx="14" cy="14" r="2.5"/><circle class="h" cx="26" cy="14" r="2.5"/><circle class="h" cx="14" cy="26" r="2.5"/><circle class="h" cx="26" cy="26" r="2.5"/><path pathLength="1" d="M14 14 26 26M26 14 14 26"/></svg></span><span>' + l + '</span>';
      el.addEventListener('click', function () { el.classList.remove('fx-sewn'); void el.offsetWidth; el.classList.add('fx-sewn'); });
    }
  });

  // Un mannequin qui montre où prendre ses mesures
  FX.register('mannequin-measure', {
    setup: function (el) {
      var M = (el.dataset.fxItems || 'Poitrine:50:32:Sous les bras, au plus fort|Taille:50:52:Au plus étroit, au-dessus du nombril|Hanches:50:68:Au plus large du bassin|Entrejambe:44:86:De l\'entrejambe au sol').split('|').map(function (r) { return r.split(':'); });
      el.innerHTML = '<div class="fx-mm" aria-hidden="true"><i></i></div><div class="fx-mm-l"></div><output aria-live="polite">Choisissez une mesure</output>';
      var v = el.querySelector('.fx-mm'), l = el.querySelector('.fx-mm-l'), o = el.querySelector('output');
      M.forEach(function (m) {
        var u = U.make('u', '', v);
        u.style.top = m[2] + '%';
        var b = U.make('button', '', l);
        b.type = 'button'; b.textContent = m[0];
        b.addEventListener('click', function () {
          l.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
          v.querySelectorAll('u').forEach(function (x) { x.classList.toggle('fx-on', x === u); });
          o.innerHTML = '<b>' + m[0] + '</b> : ' + m[3];
        });
      });
    }
  });
})(window.FX);
