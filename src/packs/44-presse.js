/* Pack 44 — Presse */
(function (FX) {
  'use strict';
  var U = FX.util;

  // Un bandeau de dernière minute qui fait défiler les titres urgents
  FX.register('breaking-banner', {
    setup: function (el) {
      var T = (el.dataset.fxItems || '14:05:Le pont de la Ribière rouvre ce soir|13:52:Fortes pluies attendues sur la côte|13:30:Le conseil municipal vote le budget').split('|').map(function (r) { var p = r.split(':'); return [p[0] + ':' + p[1], p.slice(2).join(':')]; }), k = 0;
      el.innerHTML = '<b>Dernière minute</b><div class="fx-bb3" aria-live="polite"><time></time><span></span></div>';
      var t = el.querySelector('time'), s = el.querySelector('span'), box = el.querySelector('.fx-bb3');
      var show = function () { t.textContent = T[k][0]; s.textContent = T[k][1]; box.classList.remove('fx-go'); void box.offsetWidth; box.classList.add('fx-go'); };
      el._fxNext = function () { k = (k + 1) % T.length; show(); };
      show();
      var iv = setInterval(function () { if (!el.matches(':hover, :focus-within') && !U.reduced) el._fxNext(); }, U.num(el, 'fxEvery', 4000));
    },
    trigger: function (el) { el._fxNext(); }
  });

  // Un direct : les nouvelles entrées arrivent en haut, marquées
  FX.register('live-blog', {
    setup: function (el) {
      var Q = (el.dataset.fxItems || 'Les premiers résultats arrivent.|La participation atteint 41 % à midi.|Les bureaux fermeront à 19 h.|Un recomptage est demandé dans le canton nord.').split('|'), k = 0;
      el.innerHTML = '<p class="fx-lv"><i aria-hidden="true"></i>En direct</p><ol aria-live="polite"></ol>';
      var ol = el.querySelector('ol');
      el._fxAdd = function () {
        if (k >= Q.length) k = 0;
        var d = new Date(), li = document.createElement('li');
        li.className = 'fx-new';
        li.innerHTML = '<time>' + d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }) + '</time><span>' + Q[k++] + '</span>';
        ol.insertBefore(li, ol.firstChild);
        while (ol.children.length > 4) ol.lastChild.remove();
        setTimeout(function () { li.classList.remove('fx-new'); }, 3000);
      };
      el._fxAdd(); el._fxAdd();
      if (!U.reduced) setInterval(el._fxAdd, U.num(el, 'fxEvery', 6000));
    },
    trigger: function (el) { el._fxAdd(); }
  });

  // Sélectionner une phrase dans un article fait apparaître un bouton de partage
  FX.register('quote-share', {
    setup: function (el) {
      var bar = U.make('div', 'fx-qs', el), b = U.make('button', '', bar), o = U.make('output', '', el);
      b.type = 'button'; b.textContent = 'Partager la citation';
      o.setAttribute('aria-live', 'polite');
      U.ensurePositioned(el);
      var cur = '';
      document.addEventListener('selectionchange', function () {
        var s = window.getSelection(), t = s.toString().trim();
        if (!t || !s.rangeCount || !el.contains(s.anchorNode) || t.length < 8) { bar.classList.remove('fx-on'); return; }
        var r = s.getRangeAt(0).getBoundingClientRect(), R = el.getBoundingClientRect();
        bar.style.left = (r.left + r.width / 2 - R.left) + 'px'; bar.style.top = (r.top - R.top) + 'px';
        bar.classList.add('fx-on'); cur = t;
      });
      b.addEventListener('mousedown', function (e) { e.preventDefault(); });
      b.addEventListener('click', function () {
        var text = '« ' + cur + ' »';
        if (navigator.share) navigator.share({ text: text, url: location.href }).catch(function () {});
        else if (navigator.clipboard) navigator.clipboard.writeText(text + ' ' + location.href).catch(function () {});
        o.textContent = 'Citation prête à partager';
        bar.classList.remove('fx-on');
      });
    }
  });

  // Un article réservé : un fondu, et une offre claire en dessous
  FX.register('paywall-fade', {
    setup: function (el) {
      var txt = el.querySelector('.fx-pw-t') || el.firstElementChild, price = el.dataset.fxPrice || '1 € le premier mois, puis 9,99 €', box = document.createElement('div');
      txt.classList.add('fx-pw4-t');
      box.className = 'fx-pw4';
      box.innerHTML = '<b>' + (el.dataset.fxTitle || 'La suite est réservée aux abonnés') + '</b><span>' + price + ', sans engagement</span><a href="' + (el.dataset.fxHref || '#') + '">S\'abonner</a><a class="fx-pw4-l" href="' + (el.dataset.fxLogin || '#') + '">Déjà abonné ? Se connecter</a>';
      el.appendChild(box);
    }
  });

  // Une signature d'article qui ouvre la fiche de son auteur
  FX.register('byline-card', {
    setup: function (el) {
      var n = el.dataset.fxName || 'Inès Faure', r = el.dataset.fxRole || 'Journaliste, environnement', bio = el.dataset.fxBio || 'Suit les questions de littoral et de climat depuis dix ans.', A = (el.dataset.fxItems || 'La digue qui ne tient plus|Les dunes reculent').split('|'), id = 'fxbl' + Math.floor(U.rand(1e5, 1e6));
      el.innerHTML = '<span>Par</span> <button type="button" aria-expanded="false" aria-controls="' + id + '">' + n + '</button><div class="fx-blc" id="' + id + '" hidden><b>' + n + '</b><small>' + r + '</small><p>' + bio + '</p><ul>' + A.map(function (a) { return '<li><a href="#">' + a + '</a></li>'; }).join('') + '</ul></div>';
      var b = el.querySelector('button'), c = el.querySelector('.fx-blc');
      var set = function (o) { c.hidden = !o; b.setAttribute('aria-expanded', o); };
      b.addEventListener('click', function () { set(c.hidden); });
      el.addEventListener('mouseenter', function () { set(true); });
      el.addEventListener('mouseleave', function () { set(false); });
      el.addEventListener('keydown', function (e) { if (e.key === 'Escape') { set(false); b.focus(); } });
    }
  });

  // Une affirmation vérifiée, avec son verdict et ses sources
  FX.register('fact-check', {
    entrance: true,
    setup: function (el) {
      var V = { vrai: ['Vrai', '#2eaf63', '✓'], faux: ['Faux', '#d0261c', '✕'], trompeur: ['Trompeur', '#e8930c', '!'] }, k = V[el.dataset.fxVerdict] || V.trompeur, c = el.dataset.fxClaim || '« La ville a doublé ses pistes cyclables en un an. »', w = el.dataset.fxWhy || 'Le réseau est passé de 42 à 61 km : une hausse de 45 %, pas un doublement.';
      el.style.setProperty('--fx-c', k[1]);
      el.innerHTML = '<q>' + c.replace(/[«»]/g, '').trim() + '</q><div class="fx-fc4"><i aria-hidden="true">' + k[2] + '</i><b>' + k[0] + '</b></div><p>' + w + '</p><small>Exemple fictif</small>';
    }
  });

  // Les sources d'un article, rangées et dépliables
  FX.register('source-trail', {
    setup: function (el) {
      var S = (el.dataset.fxItems || 'Rapport:Observatoire du littoral:2026|Entretien:Maire de la commune:2026|Données:Relevés marégraphiques:2025').split('|').map(function (r) { return r.split(':'); }), id = 'fxst' + Math.floor(U.rand(1e5, 1e6));
      el.innerHTML = '<button type="button" aria-expanded="false" aria-controls="' + id + '">Nos sources <span>(' + S.length + ')</span></button><ol id="' + id + '" hidden>' + S.map(function (s, i) { return '<li style="--fx-i:' + i + '"><em>' + s[0] + '</em> ' + s[1] + ', ' + s[2] + '</li>'; }).join('') + '</ol>';
      var b = el.querySelector('button'), ol = el.querySelector('ol');
      b.addEventListener('click', function () { var o = ol.hidden; ol.hidden = !o; b.setAttribute('aria-expanded', o); });
    }
  });

  // Ce qui a changé dans un article mis à jour
  FX.register('update-diff', {
    entrance: true,
    setup: function (el) {
      var a = el.dataset.fxBefore || 'Le pont restera fermé jusqu\'à lundi.', b = el.dataset.fxAfter || 'Le pont rouvre ce soir à 20 h.', t = el.dataset.fxTime || '14 h 05';
      el.innerHTML = '<p class="fx-ud-h">Mis à jour à ' + t + '</p><p><del>' + a + '</del></p><p><ins>' + b + '</ins></p>';
    }
  });

  // Un hémicycle : les sièges se remplissent groupe par groupe
  FX.register('hemicycle', {
    entrance: true,
    setup: function (el) {
      var G = (el.dataset.fxItems || 'Groupe A:18:#d0261c|Groupe B:24:#e8930c|Groupe C:9:#2eaf63|Groupe D:21:#2d6fd2|Groupe E:8:#6b4fa0').split('|').map(function (r) { var p = r.split(':'); return [p[0], +p[1], p[2]]; }), tot = G.reduce(function (a, g) { return a + g[1]; }, 0), R = 5, P = [];
      for (var r = 0; r < R; r++) { var rad = 40 + r * 11, n = Math.round(tot * rad / (R * 40 + 110)); for (var k = 0; k < n; k++) P.push([Math.PI * (1 - k / Math.max(1, n - 1)), rad]); }
      while (P.length < tot) P.push([Math.PI / 2, 40 + R * 11]);
      P = P.slice(0, tot).sort(function (a, b) { return b[0] - a[0]; });
      var s = '<svg viewBox="-100 -100 200 108" aria-hidden="true">', i = 0;
      G.forEach(function (g) { for (var k = 0; k < g[1]; k++, i++) { var p = P[i]; s += '<circle r="4" cx="' + (Math.cos(p[0]) * p[1]).toFixed(1) + '" cy="' + (-Math.sin(p[0]) * p[1]).toFixed(1) + '" fill="' + g[2] + '" style="--fx-i:' + i + '"/>'; } });
      el.innerHTML = s + '<text y="-4">' + tot + '</text></svg><ul>' + G.map(function (g) { return '<li><i style="background:' + g[2] + '"></i>' + g[0] + ' ' + g[1] + '</li>'; }).join('') + '</ul><small>Majorité : ' + (Math.floor(tot / 2) + 1) + ' sièges. Résultats fictifs.</small>';
    }
  });

  // Un sondage avec sa marge d'erreur : l'écart est-il réel ?
  FX.register('poll-margin', {
    entrance: true,
    setup: function (el) {
      var R = (el.dataset.fxItems || 'Option A:46|Option B:43|Sans avis:11').split('|').map(function (r) { var p = r.split(':'); return [p[0], +p[1]]; }), m = U.num(el, 'fxMargin', 3.1), h = '';
      R.forEach(function (r, i) { h += '<li style="--fx-v:' + r[1] / 100 + ';--fx-m:' + m / 100 + ';--fx-i:' + i + '"><span>' + r[0] + '</span><div><i></i><em></em></div><b>' + r[1] + ' %</b></li>'; });
      var close = Math.abs(R[0][1] - R[1][1]) < 2 * m;
      el.innerHTML = '<ul>' + h + '</ul><p>' + (close ? 'Écart dans la marge d\'erreur : impossible de départager.' : 'Écart supérieur à la marge d\'erreur.') + '</p><small>Marge ± ' + String(m).replace('.', ',') + ' points. Sondage fictif.</small>';
    }
  });

  // Une carte en tuiles : chaque région, une case colorée
  FX.register('region-tiles', {
    entrance: true,
    setup: function (el) {
      var R = (el.dataset.fxItems || 'NO:1:1:42|NE:3:1:58|OU:0:2:35|CE:2:2:51|ES:4:2:63|SO:1:3:29|SU:3:3:47').split('|').map(function (r) { var p = r.split(':'); return [p[0], +p[1], +p[2], +p[3]]; }), lo = Math.min.apply(null, R.map(function (r) { return r[3]; })), hi = Math.max.apply(null, R.map(function (r) { return r[3]; })), box = U.make('div', 'fx-rt3', el), o = U.make('output', '', el);
      o.setAttribute('aria-live', 'polite');
      o.textContent = 'Touchez une région';
      R.forEach(function (r, i) {
        var b = U.make('button', '', box), q = (r[3] - lo) / (hi - lo || 1);
        b.type = 'button'; b.textContent = r[0]; b.setAttribute('aria-label', 'Région ' + r[0] + ', ' + r[3] + ' %');
        b.style.gridColumn = r[1] + 1; b.style.gridRow = r[2] + 1;
        b.style.setProperty('--fx-q', q.toFixed(2)); b.style.setProperty('--fx-tc', q > .5 ? '#fff' : '#0d2a55'); b.style.setProperty('--fx-i', i);
        b.addEventListener('click', function () { o.innerHTML = 'Région <b>' + r[0] + '</b> : ' + r[3] + ' %'; });
      });
      U.make('small', '', el).textContent = 'Valeurs fictives. Plus foncé = plus élevé.';
    }
  });

  // Choisir une newsletter, voir à quoi elle ressemble, s'inscrire
  FX.register('edition-preview', {
    setup: function (el) {
      var N = JSON.parse(el.dataset.fxData || '{"Le matin":["7 h, chaque jour","Les cinq infos à connaître avant le café."],"Le week-end":["Samedi","Une enquête longue et nos coups de cœur."],"Planète":["Jeudi","Climat, biodiversité, solutions locales."]}');
      el.innerHTML = '<div class="fx-ep2" role="radiogroup" aria-label="Newsletter"></div><div class="fx-ep2-p" aria-live="polite"></div><form><input type="email" required placeholder="votre@adresse.fr" aria-label="Adresse e-mail"><button>S\'inscrire</button></form><output aria-live="polite"></output>';
      var g = el.querySelector('.fx-ep2'), p = el.querySelector('.fx-ep2-p'), o = el.querySelector('output'), cur = '';
      Object.keys(N).forEach(function (k, i) {
        var b = U.make('button', '', g);
        b.type = 'button'; b.setAttribute('role', 'radio'); b.textContent = k;
        b.addEventListener('click', function () { cur = k; g.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-checked', x === b); }); p.innerHTML = '<small>' + N[k][0] + '</small><b>' + k + '</b><span>' + N[k][1] + '</span>'; p.classList.remove('fx-go'); void p.offsetWidth; p.classList.add('fx-go'); });
        if (!i) b.click();
      });
      el.querySelector('form').addEventListener('submit', function (e) { e.preventDefault(); o.textContent = 'Inscription à « ' + cur + ' » : vérifiez votre boîte mail pour confirmer.'; el.dispatchEvent(new CustomEvent('fx:subscribe', { bubbles: true, detail: { edition: cur, email: e.target.querySelector('input').value } })); });
    }
  });

  // Une photo de presse avec sa légende et son crédit
  FX.register('photo-credit', {
    setup: function (el) {
      var cap = el.dataset.fxCaption || 'Les quais au petit matin, après la tempête.', cr = el.dataset.fxCredit || 'Photo : Atelier fictif';
      var fc = document.createElement('figcaption');
      fc.innerHTML = '<span>' + cap + '</span><small>' + cr + '</small>';
      el.appendChild(fc);
      el.tabIndex = 0;
    }
  });

  // Mettre un article de côté pour le lire plus tard
  FX.register('read-later', {
    setup: function (el) {
      var key = el.dataset.fxKey || 'fx-read-later', id = el.dataset.fxId || 'article-demo', L = [];
      try { L = JSON.parse(localStorage.getItem(key)) || []; } catch (err) {}
      el.innerHTML = '<button type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v18l-6-4-6 4Z"/></svg><span></span></button><small aria-live="polite"></small>';
      var b = el.querySelector('button'), s = el.querySelector('span'), c = el.querySelector('small');
      var show = function (anim) {
        var on = L.indexOf(id) >= 0;
        b.setAttribute('aria-pressed', on); s.textContent = on ? 'Mis de côté' : 'Lire plus tard';
        c.textContent = L.length + ' article' + (L.length > 1 ? 's' : '') + ' à lire';
        if (anim) { b.classList.remove('fx-go'); void b.offsetWidth; b.classList.add('fx-go'); }
      };
      b.addEventListener('click', function () {
        var k = L.indexOf(id);
        if (k >= 0) L.splice(k, 1); else L.push(id);
        try { localStorage.setItem(key, JSON.stringify(L)); } catch (err) {}
        show(true);
      });
      show();
    }
  });

  // Trois chiffres clés qui se comptent, avec leur contexte
  FX.register('key-figures', {
    entrance: true,
    setup: function (el) {
      var F = (el.dataset.fxItems || '61:km:de pistes cyclables|12:%:de trafic automobile en moins|4 200::cyclistes par jour sur le pont').split('|').map(function (r) { return r.split(':'); });
      el.innerHTML = F.map(function (f, i) { return '<div style="--fx-i:' + i + '"><b data-v="' + f[0].replace(/\s/g, '') + '">' + f[0] + '</b><small>' + f[1] + '</small><span>' + f[2] + '</span></div>'; }).join('') + '<p>' + (el.dataset.fxSource || 'Source fictive, 2026') + '</p>';
    },
    enter: function (el) {
      el.querySelectorAll('b').forEach(function (b) { var v = +b.dataset.v; U.tween(b, 1200, function (p) { b.textContent = Math.round(v * U.easeOut(p)).toLocaleString('fr-FR'); }); });
    }
  });

  // Un sondage de lecteurs : on vote, puis on voit ce que pensent les autres
  FX.register('reader-poll', {
    setup: function (el) {
      var Q = el.dataset.fxQuestion || 'Faut-il piétonniser le centre-ville ?', R = (el.dataset.fxItems || 'Oui:412|Non:287|Le week-end seulement:198').split('|').map(function (r) { var p = r.split(':'); return [p[0], +p[1]]; });
      el.innerHTML = '<p>' + Q + '</p><div class="fx-rp"></div><small></small>';
      var box = el.querySelector('.fx-rp'), sm = el.querySelector('small');
      var results = function (k) {
        R[k][1]++;
        var t = R.reduce(function (a, r) { return a + r[1]; }, 0);
        box.innerHTML = R.map(function (r, i) { var q = r[1] / t; return '<div class="' + (i === k ? 'fx-me' : '') + '" style="--fx-q:' + q + '"><span>' + r[0] + '</span><b>' + Math.round(q * 100) + ' %</b></div>'; }).join('');
        box.setAttribute('role', 'status');
        sm.textContent = t + ' votes, sans valeur statistique';
      };
      R.forEach(function (r, i) { var b = U.make('button', '', box); b.type = 'button'; b.textContent = r[0]; b.addEventListener('click', function () { results(i); }); });
      sm.textContent = 'Votez pour voir les résultats';
    }
  });

  // Régler la lecture d'un article : taille, interligne, thème
  FX.register('reader-settings', {
    setup: function (el) {
      var key = el.dataset.fxKey, st = { s: 14, l: 1.5, t: 'clair' };
      if (key) try { st = Object.assign(st, JSON.parse(localStorage.getItem(key))); } catch (err) {}
      var txt = el.querySelector('p') || el.firstElementChild, bar = document.createElement('div');
      bar.className = 'fx-rs4';
      bar.innerHTML = '<button type="button" data-a="-">A−</button><button type="button" data-a="+">A+</button><button type="button" data-a="l">Interligne</button><button type="button" data-a="t">Thème</button>';
      el.insertBefore(bar, el.firstChild);
      var apply = function () {
        txt.style.fontSize = st.s + 'px'; txt.style.lineHeight = st.l;
        el.dataset.fxTheme = st.t;
        if (key) try { localStorage.setItem(key, JSON.stringify(st)); } catch (err) {}
      };
      bar.addEventListener('click', function (e) {
        var a = e.target.dataset.a;
        if (a === '-') st.s = Math.max(11, st.s - 1);
        if (a === '+') st.s = Math.min(22, st.s + 1);
        if (a === 'l') st.l = st.l >= 1.9 ? 1.3 : +(st.l + .2).toFixed(1);
        if (a === 't') st.t = { clair: 'sépia', 'sépia': 'sombre', sombre: 'clair' }[st.t];
        apply();
      });
      apply();
    }
  });

  // Un rectificatif clair en tête d'article
  FX.register('correction-notice', {
    setup: function (el) {
      var d = el.dataset.fxDate || '12 mars', s = el.dataset.fxSummary || 'Une version précédente indiquait un mauvais montant.', x = el.dataset.fxDetail || 'Le budget voté est de 4,2 millions d\'euros, et non de 42 millions.';
      el.setAttribute('role', 'note');
      el.innerHTML = '<b>Rectificatif du ' + d + '</b><span>' + s + '</span><details><summary>Lire le détail</summary><p>' + x + '</p></details>';
    }
  });

  // Les sujets du moment, à la taille de leur importance
  FX.register('trending-tags', {
    setup: function (el) {
      var T = (el.dataset.fxItems || 'Élections:92|Tempête:78|Budget:55|Pont:40|Festival:34|Marée:28|École:20').split('|').map(function (r) { var p = r.split(':'); return [p[0], +p[1]]; }), max = Math.max.apply(null, T.map(function (t) { return t[1]; })), box = U.make('div', 'fx-tt3', el);
      T.forEach(function (t, i) {
        var a = U.make('a', '', box);
        a.href = '#'; a.textContent = t[0];
        a.style.setProperty('--fx-q', (t[1] / max).toFixed(2)); a.style.setProperty('--fx-i', i);
        a.setAttribute('aria-label', t[0] + ', tendance ' + (i + 1));
      });
    }
  });

  // Une une de journal qui se compose bloc par bloc
  FX.register('front-page-grid', {
    entrance: true,
    setup: function (el) {
      var A = (el.dataset.fxItems || 'La digue tiendra-t-elle l\'hiver ?|Budget : les écoles d\'abord|Le festival double sa jauge|Pont : réouverture ce soir').split('|');
      el.innerHTML = '<header>' + (el.dataset.fxTitle || 'Le Quotidien du Port') + '<small>' + new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }) + '</small></header><div class="fx-fpg">' + A.map(function (a, i) { return '<a href="#" class="' + (i ? '' : 'fx-lead') + '" style="--fx-i:' + i + '"><i aria-hidden="true"></i>' + a + '</a>'; }).join('') + '</div>';
    }
  });

  // Une mini grille de mots croisés, avec vérification
  FX.register('mini-crossword', {
    setup: function (el) {
      var G = (el.dataset.fxGrid || 'PORT#|AIRE#|NEON#|ENTE#').split('|'), D = (el.dataset.fxClues || 'Lieu des bateaux|Surface|Gaz lumineux|Greffe de fruitier').split('|'), H = G.length, W = G[0].length, box = U.make('div', 'fx-mc2', el), cl = U.make('ol', '', el), b = U.make('button', '', el), o = U.make('output', '', el);
      box.style.setProperty('--fx-w2', W);
      o.setAttribute('aria-live', 'polite');
      G.forEach(function (row, y) { row.split('').forEach(function (c, x) { if (c === '#') { U.make('i', '', box); return; } var inp = U.make('input', '', box); inp.maxLength = 1; inp.dataset.a = c; inp.setAttribute('aria-label', 'Ligne ' + (y + 1) + ', case ' + (x + 1)); }); });
      D.forEach(function (d) { U.make('li', '', cl).textContent = d; });
      var I = box.querySelectorAll('input');
      I.forEach(function (inp, k) {
        inp.addEventListener('input', function () { inp.value = inp.value.toUpperCase(); inp.classList.remove('fx-ok', 'fx-ko'); if (inp.value && I[k + 1]) I[k + 1].focus(); });
        inp.addEventListener('keydown', function (e) { if (e.key === 'Backspace' && !inp.value && I[k - 1]) I[k - 1].focus(); });
      });
      b.type = 'button'; b.textContent = 'Vérifier';
      b.addEventListener('click', function () { var ok = 0; I.forEach(function (i) { var g = i.value === i.dataset.a; i.classList.toggle('fx-ok', g); i.classList.toggle('fx-ko', !!i.value && !g); if (g) ok++; }); o.textContent = ok === I.length ? 'Grille complète !' : ok + ' lettres justes sur ' + I.length; });
    }
  });

  // Un communiqué sous embargo, révélé à l'heure dite
  FX.register('embargo-countdown', {
    setup: function (el) {
      var at = el.dataset.fxDate ? new Date(el.dataset.fxDate) : new Date(Date.now() + U.num(el, 'fxSeconds', 8) * 1000), c = el.innerHTML;
      el.innerHTML = '<div class="fx-em" role="timer"><b>Sous embargo</b><span></span></div><div class="fx-em-c" hidden>' + c + '</div>';
      var s = el.querySelector('.fx-em span'), box = el.querySelector('.fx-em-c');
      var go = function () {
        var l = at - Date.now();
        if (l <= 0) { clearInterval(iv); el.classList.add('fx-free'); box.hidden = false; s.textContent = 'Embargo levé à ' + at.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }); return; }
        var t = Math.ceil(l / 1000);
        s.textContent = 'Levée dans ' + (t >= 3600 ? Math.floor(t / 3600) + ' h ' : '') + Math.floor(t / 60) % 60 + ' min ' + String(t % 60).padStart(2, '0') + ' s';
      };
      var iv = setInterval(go, 1000);
      go();
    }
  });

  // Un journal plié qui s'ouvre sur son contenu
  FX.register('newspaper-unfold', {
    entrance: true,
    setup: function (el) {
      var c = el.innerHTML;
      el.innerHTML = '<div class="fx-nu"><div class="fx-nu-b">' + c + '</div><div class="fx-nu-t" aria-hidden="true"></div></div>';
    }
  });

  // Écouter un article, à la vitesse de son choix
  FX.register('listen-article', {
    setup: function (el) {
      var txt = (el.querySelector('.fx-la-t') || el).textContent.trim(), bar = document.createElement('div'), ok = !!window.speechSynthesis;
      bar.className = 'fx-la';
      bar.innerHTML = '<button type="button" aria-pressed="false">▶ Écouter</button><select aria-label="Vitesse"><option value=".8">0,8×</option><option value="1" selected>1×</option><option value="1.25">1,25×</option><option value="1.5">1,5×</option></select><i aria-hidden="true"></i>';
      el.insertBefore(bar, el.firstChild);
      var b = bar.querySelector('button'), s = bar.querySelector('select'), prog = bar.querySelector('i');
      if (!ok) { b.disabled = true; b.textContent = 'Lecture audio indisponible'; return; }
      var stop = function () { speechSynthesis.cancel(); b.setAttribute('aria-pressed', 'false'); b.textContent = '▶ Écouter'; };
      b.addEventListener('click', function () {
        if (b.getAttribute('aria-pressed') === 'true') return stop();
        var u = new SpeechSynthesisUtterance(txt);
        u.lang = 'fr-FR'; u.rate = +s.value;
        u.onboundary = function (e) { prog.style.width = e.charIndex / txt.length * 100 + '%'; };
        u.onend = stop;
        speechSynthesis.cancel(); speechSynthesis.speak(u);
        b.setAttribute('aria-pressed', 'true'); b.textContent = '❚❚ Arrêter';
      });
    }
  });
})(window.FX);
